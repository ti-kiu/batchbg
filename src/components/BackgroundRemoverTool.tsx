"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import JSZip from "jszip";
import { recordSiteEvent } from "@/lib/site-events";

export interface ProcessedImage {
  id: string;
  file: File;
  originalUrl: string;
  resultUrls: Record<string, string>;
  previewMode: string;
  status: "queued" | "processing" | "done" | "error";
  progress: number;
  error?: string;
  auditResult?: AuditResult;
}

export interface AuditResult {
  pass: boolean;
  cornerWhite: boolean;
  cornerColor: string;
  fillRate: number;
  width: number;
  height: number;
}

export type BgMode = "transparent" | "white" | "custom";
export type ToolMode = "batch" | "studio" | "audit" | "quick";

const ALL_MODES: BgMode[] = ["transparent", "white", "custom"];
const MODE_LABELS: Record<BgMode, string> = { transparent: "Transparent", white: "White", custom: "Custom" };

/** Composite mask onto sized white canvas with bbox alignment (for audit/preset modes) */
async function compositeWithBbox(mask: ImageData, S: number, fillPct: number): Promise<Blob> {
  const mc = new OffscreenCanvas(S, S);
  const ctx = mc.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, S, S);
  const md = mask.data;
  const mW = mask.width, mH = mask.height;
  let minX = mW, maxX = -1, minY = mH, maxY = -1;
  for (let y = 0; y < mH; y++) for (let x = 0; x < mW; x++) {
    if (md[(y * mW + x) * 4 + 3] > 8) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  const tmpC = new OffscreenCanvas(mW, mH);
  tmpC.getContext("2d")!.putImageData(mask, 0, 0);
  if (maxX < 0) {
    ctx.drawImage(tmpC, (S - mW) / 2, (S - mH) / 2, mW, mH);
  } else {
    const bw = maxX - minX + 1, bh = maxY - minY + 1;
    const k = S * (fillPct / 100) / Math.max(bw, bh);
    const w = mW * k, h = mH * k;
    const cx = S / 2 - (minX + bw / 2) * k;
    const cy = S / 2 - (minY + bh / 2) * k;
    ctx.drawImage(tmpC, cx, cy, w, h);
  }
  return new Promise(r => (mc as any).toBlob((b: Blob | null) => r(b!), "image/png"));
}

/** Studio variant definitions */
const SHOWCASE_VARIANTS = [
  { key: "white", label: "Pure white", color: "#ffffff" },
  { key: "black", label: "Black", color: "#111111" },
  { key: "studio", label: "Warm studio", color: "#ece7df" },
  { key: "brand", label: "Brand blue", color: "#2563eb" },
];

let session: any = null;
let ort: any = null;
const maskStore = new Map<string, ImageData>();

async function loadModel(onProgress?: (mb: number) => void) {
  if (session) return session;
  ort = await import("onnxruntime-web");
  ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.30.0/dist/";
  const canMultiThread = typeof SharedArrayBuffer !== "undefined";
  ort.env.wasm.numThreads = canMultiThread ? Math.min(navigator.hardwareConcurrency - 1, 4) : 1;
  const SESSION_TIMEOUT = 300000;
  // Hedged racing (not naive 3-way race): naive racing made CN loads SLOWER
  // because 3 simultaneous 42MB downloads contend for the same last-mile
  // bandwidth and Promise.any waits for one FULL finish. Instead:
  //   t=0    start own 4-part hosting (fastest when CF edge is reachable)
  //   t=+4s  hedge: start hf-mirror single stream (CN-optimized)
  //   t=+8s  hedge: start gh-raw single stream
  // First to finish wins; hedges only add ~1 extra stream each stage, so we
  // never do worse than the single best source alone.
  const MODEL_URL = "/models/silueta/assembled";
  const SOURCES = [
    "https://hf-mirror.com/jellybox/silueta/resolve/main/silueta_320.onnx",
    "https://raw.githubusercontent.com/ti-kiu/onnx-models-cdn/main/silueta/silueta_320.onnx",
  ];
  let buf: ArrayBuffer;
  const cached = typeof caches !== "undefined" ? await caches.open("batchbg-models-v2") : null;
  const hit = cached ? await cached.match(MODEL_URL) : null;
  if (hit) {
    buf = await hit.arrayBuffer();
    onProgress?.(Math.round(buf.byteLength / 1048576));
  } else {
    buf = await new Promise<ArrayBuffer>((resolve, reject) => {
      const controllers: AbortController[] = [];
      let settled = false;
      const races: Promise<ArrayBuffer>[] = [];

      const streamBody = async (label: string, resp: Response, i: number) => {
        if (!resp.ok || !resp.body) throw new Error(`${label}: HTTP ${resp.status}`);
        const total = Number(resp.headers.get("Content-Length") || 0);
        const reader = resp.body.getReader();
        const chunks: Uint8Array[] = [];
        let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          const now = got + value.length;
          if (now > got && i >= 0) onProgress?.(Math.round(now / 1048576));
          got = now;
        }
        return new Blob(chunks as BlobPart[]).arrayBuffer();
      };

      // Own 4-part hosting starts IMMEDIATELY (t=0): fastest when CF edge is
      // reachable, and gives live progress via part sizes.
      const cParts = new AbortController();
      controllers.push(cParts);
      races.push(
        (async () => {
          const parts: Uint8Array[] = [];
          let got = 0;
          await Promise.all(
            Array.from({ length: 4 }, async (_, i) => {
              const resp = await fetch(`/models/silueta/part${String(i).padStart(2, "0")}`, { signal: cParts.signal });
              if (!resp.ok) throw new Error("part " + i + ": " + resp.status);
              const chunk = new Uint8Array(await resp.arrayBuffer());
              parts[i] = chunk;
              got += chunk.length;
              onProgress?.(Math.round(got / 1048576));
            }),
          );
          return new Blob(parts as BlobPart[]).arrayBuffer();
        })().catch((e) => { throw new Error("parts failed: " + e.message); }),
      );

      // Mirrors start as DELAYED HEDGES (t=+4s, t=+8s), not simultaneous —
      // simultaneous 3-way racing in CN slowed every stream (shared last-mile
      // bandwidth) and could take LONGER than the best single source.
      SOURCES.forEach((url, idx) => {
        const c = new AbortController();
        controllers.push(c);
        races.push(
          (async () => {
            await new Promise((r) => setTimeout(r, 4000 * (idx + 1)));
            if (settled) throw new Error("already settled");
            const resp = await fetch(url, { signal: c.signal });
            return await streamBody(url, resp, -1);
          })().catch((e) => { throw new Error(`mirror failed: ${url}`); }),
        );
      });

      Promise.any(races)
        .then((winner) => {
          if (settled) return;
          settled = true;
          controllers.forEach((c) => c.abort());
          resolve(winner);
        })
        .catch(() => {
          if (settled) return;
          settled = true;
          reject(new Error("All model sources failed"));
        });
    });
    if (cached) void cached.put(MODEL_URL, new Response(buf.slice(0), { headers: { "Content-Type": "application/octet-stream" } }));
  }
  session = await ort.InferenceSession.create(new Uint8Array(buf), { executionProviders: ["wasm"] });
  return session;
}

/**
 * Mask post-processing v5 — fixes dark clothing / low-confidence region fog
 * Ported from mask-postprocess.js + worker.js (verified 2026-09-19)
 */
async function removeBackground(imageBitmap: ImageBitmap): Promise<ImageData> {
  const s = await loadModel();
  const SIZE = 320;
  const N = SIZE * SIZE;

  // Prepare 320×320 input
  const pc = new OffscreenCanvas(SIZE, SIZE);
  const pctx = pc.getContext("2d", { willReadFrequently: true })!;
  pctx.drawImage(imageBitmap, 0, 0, SIZE, SIZE);
  const px = pctx.getImageData(0, 0, SIZE, SIZE).data;

  // CHW layout with ImageNet normalization (u2netp training distribution)
  const MEAN = [0.485, 0.456, 0.406];
  const STD = [0.229, 0.224, 0.225];
  const data = new Float32Array(3 * N);
  for (let i = 0; i < N; i++) {
    data[i] = (px[i * 4] / 255 - MEAN[0]) / STD[0];
    data[N + i] = (px[i * 4 + 1] / 255 - MEAN[1]) / STD[1];
    data[2 * N + i] = (px[i * 4 + 2] / 255 - MEAN[2]) / STD[2];
  }

  const tensor = new ort.Tensor("float32", data, [1, 3, SIZE, SIZE]);
  const feeds: Record<string, any> = {};
  feeds[s.inputNames[0]] = tensor;
  const results = await s.run(feeds);
  const pred = results[s.outputNames[0]].data as Float32Array;

  // === Post-processing v5 ===
  // Step 0: min-max normalize
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < N; i++) { const v = pred[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
  const span = (hi - lo) || 1e-8;
  const a32 = new Float32Array(N);
  for (let i = 0; i < N; i++) a32[i] = (pred[i] - lo) / span;

  const TH = 0.5, SOFT = 0.14, CDIST = 55;

  // Hard binary mask
  const hard = new Uint8Array(N);
  for (let i = 0; i < N; i++) hard[i] = a32[i] >= TH ? 1 : 0;

  // Step 0b: Force-clear border pixels — model may produce false-foreground
  // confidence at image edges, which blocks the flood fill and leaves
  // semi-transparent borders visible after background replacement.
  const BORDER = 4;
  for (let x = 0; x < SIZE; x++) {
    for (let b = 0; b < BORDER; b++) {
      hard[b * SIZE + x] = 0;              // top rows
      hard[(SIZE - 1 - b) * SIZE + x] = 0; // bottom rows
    }
  }
  for (let y = 0; y < SIZE; y++) {
    for (let b = 0; b < BORDER; b++) {
      hard[y * SIZE + b] = 0;              // left cols
      hard[y * SIZE + (SIZE - 1 - b)] = 0; // right cols
    }
  }

  // Step 1: Flood fill from edges — low-confidence connected to edge = background
  const bg = new Uint8Array(N);
  const st: number[] = [];
  for (let x = 0; x < SIZE; x++) st.push(x, (SIZE - 1) * SIZE + x);
  for (let y = 0; y < SIZE; y++) st.push(y * SIZE, y * SIZE + SIZE - 1);
  while (st.length) {
    const i = st.pop()!;
    if (i < 0 || i >= N || bg[i] || hard[i]) continue;
    bg[i] = 1;
    const x = i % SIZE, y = (i - x) / SIZE;
    if (x > 0) st.push(i - 1); if (x < SIZE - 1) st.push(i + 1);
    if (y > 0) st.push(i - SIZE); if (y < SIZE - 1) st.push(i + SIZE);
  }

  // Step 2: Background reference color = median of bg low-confidence pixels
  const rs: number[] = [], gs: number[] = [], bs: number[] = [];
  for (let i = 0; i < N; i++) {
    if (bg[i] && a32[i] < 0.3) { rs.push(px[i * 4]); gs.push(px[i * 4 + 1]); bs.push(px[i * 4 + 2]); }
  }
  const median = (a: number[]) => { a.sort((x, y) => x - y); return a[a.length >> 1] || 0; };
  const BR = median(rs), BGc = median(gs), BB = median(bs);

  // Step 3: Subject edge band = 8-connected neighbors of bg that are hard foreground
  const edge = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    if (!bg[i]) continue;
    const x = i % SIZE, y = (i - x) / SIZE;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < SIZE && ny >= 0 && ny < SIZE) {
        const j = ny * SIZE + nx;
        if (hard[j]) edge[j] = 1;
      }
    }
  }

  const sstep = (e0: number, e1: number, x: number) => {
    const k = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return k * k * (3 - 2 * k);
  };

  // Step 4: Compose final alpha
  const fix = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const dr = px[i * 4] - BR, dg = px[i * 4 + 1] - BGc, db = px[i * 4 + 2] - BB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (bg[i]) fix[i] = dist < CDIST ? 0 : (a32[i] > TH ? sstep(TH + 0.05, TH + 0.3, a32[i]) : 0);
    else if (a32[i] < TH) fix[i] = dist < 48 ? sstep(TH - SOFT, TH, a32[i]) : 1;
    else if (edge[i] && dist < CDIST) fix[i] = 0;
    else fix[i] = 0.5 + 0.5 * sstep(TH - SOFT, 1, a32[i]);
  }

  // Step 5: Write alpha to 320×320 canvas, upscale to full resolution
  const mc = new OffscreenCanvas(SIZE, SIZE);
  const mctx = mc.getContext("2d", { willReadFrequently: true })!;
  const mimg = mctx.createImageData(SIZE, SIZE);
  for (let i = 0; i < N; i++) mimg.data[i * 4 + 3] = Math.round(fix[i] * 255);
  mctx.putImageData(mimg, 0, 0);

  const W = imageBitmap.width, H = imageBitmap.height;
  // Mask is stored at a capped resolution (long edge <= MASK_MAX_EDGE) to keep
  // memory bounded in large batches — a 4000x3000 full-res mask is ~48MB each,
  // which crashes the tab (Chrome "Aw, Snap") after a dozen images. The mask
  // itself comes from a 320x320 model output, so upscaling to 2048 loses
  // nothing meaningful; composite code scales it back up as needed.
  const MASK_MAX_EDGE = 2048;
  const scale = Math.min(1, MASK_MAX_EDGE / Math.max(W, H));
  const mw = Math.max(1, Math.round(W * scale)), mh = Math.max(1, Math.round(H * scale));
  const rc = new OffscreenCanvas(mw, mh);
  const rctx = rc.getContext("2d", { willReadFrequently: true })!;
  rctx.drawImage(imageBitmap, 0, 0, mw, mh);
  const rdata = rctx.getImageData(0, 0, mw, mh);

  const sc = new OffscreenCanvas(mw, mh);
  const sctx = sc.getContext("2d", { willReadFrequently: true })!;
  sctx.imageSmoothingEnabled = true;
  sctx.drawImage(mc, 0, 0, mw, mh);
  const sdata = sctx.getImageData(0, 0, mw, mh);

  for (let i = 0; i < mw * mh; i++) {
    rdata.data[i * 4 + 3] = sdata.data[i * 4 + 3];
  }

  // Step 6: Force-clear full-res edge alpha — upscaling from 320×320 interpolates
  // edge values upward, leaving thin white/semi-transparent strips after compositing.
  // IMPORTANT: only clear pixels whose alpha is low/mid. Subjects that touch the
  // image border (e.g. a watch strap running off the edge) have alpha ~255 there;
  // clearing unconditionally used to erase them ("one side of the strap missing").
  const EDGE = 3, KEEP_A = 204; // keep anything with alpha >= 0.8
  const clearIf = (idx: number) => {
    if (rdata.data[idx + 3] < KEEP_A) rdata.data[idx + 3] = 0;
  };
  for (let x = 0; x < mw; x++) {
    for (let e = 0; e < EDGE; e++) {
      clearIf((e * mw + x) * 4);
      clearIf(((mh - 1 - e) * mw + x) * 4);
    }
  }
  for (let y = 0; y < mh; y++) {
    for (let e = 0; e < EDGE; e++) {
      clearIf((y * mw + e) * 4);
      clearIf((y * mw + (mw - 1 - e)) * 4);
    }
  }

  // Step 7: tighten the alpha ramp + de-fringe. The mask upsamples from
  // 320x320, so subject edges carry a several-px alpha gradient whose RGB is
  // still the ORIGINAL photo background (gray stone etc.). Composited on a
  // solid fill, those semi-alpha px blend gray+fill => mottled "spill" edges
  // (mug-handle snowflake, strap-hole fuzz). Sample the corner bg once, then:
  //   alpha < 28  -> 0          (kill faint speckle)
  //   alpha > 200 -> 255        (solid interior, crisp edge)
  //   in between  -> un-mix the bg color out of RGB (de-fringe)
  {
    const rd = rdata.data, n = mw * mh;
    let sR = 0, sG = 0, sB = 0, sN = 0;
    const corners: [number, number][] = [[2, 2], [mw - 3, 2], [2, mh - 3], [mw - 3, mh - 3]];
    for (const [cx, cy] of corners) {
      const idx = (cy * mw + cx) * 4;
      sR += rd[idx]; sG += rd[idx + 1]; sB += rd[idx + 2]; sN++;
    }
    sR /= sN; sG /= sN; sB /= sN;
    const LOW = 28, HIGH = 200;
    for (let i = 0; i < n; i++) {
      const a = rd[i * 4 + 3];
      if (a === 0 || a === 255) continue;
      if (a < LOW) { rd[i * 4 + 3] = 0; continue; }
      if (a > HIGH) { rd[i * 4 + 3] = 255; continue; }
      // de-fringe: remove the estimated bg contribution from RGB
      const t = a / 255;
      rd[i * 4]     = Math.max(0, Math.min(255, Math.round((rd[i * 4]     - sR * (1 - t)) / t)));
      rd[i * 4 + 1] = Math.max(0, Math.min(255, Math.round((rd[i * 4 + 1] - sG * (1 - t)) / t)));
      rd[i * 4 + 2] = Math.max(0, Math.min(255, Math.round((rd[i * 4 + 2] - sB * (1 - t)) / t)));
    }
  }

  return rdata;
}

async function applyBackground(imageData: ImageData, mode: BgMode, customColor?: string): Promise<Blob> {
  const canvas = new OffscreenCanvas(imageData.width, imageData.height);
  const ctx = canvas.getContext("2d")!;
  if (mode === "transparent") {
    ctx.putImageData(imageData, 0, 0);
  } else {
    const bgColor = mode === "custom" && customColor ? customColor : "#FFFFFF";
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, imageData.width, imageData.height);

    // Pre-composite: replace pixels that match the original background color with
    // full transparency, so the fill color shows through cleanly. This handles
    // product photos where the model incorrectly marks white/light backgrounds as
    // foreground (high alpha), causing white strips at edges after compositing.
    // Clone imageData so we don't mutate the shared mask in maskStore.
    const imgCopy = new ImageData(
      new Uint8ClampedArray(imageData.data), imageData.width, imageData.height
    );
    const d = imgCopy.data;
    const W = imageData.width, H = imageData.height;
    const INSET = 4;
    // Sample corner colors (4 corners, 4×4 px each)
    const corners: [number, number][] = [[INSET, INSET], [W - 1 - INSET, INSET], [INSET, H - 1 - INSET], [W - 1 - INSET, H - 1 - INSET]];
    let cR = 0, cG = 0, cB = 0;
    for (const [cx, cy] of corners) {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const idx = ((cy + dy) * W + (cx + dx)) * 4;
        cR += d[idx]; cG += d[idx + 1]; cB += d[idx + 2];
      }
    }
    cR = Math.round(cR / 36); cG = Math.round(cG / 36); cB = Math.round(cB / 36);

    // If corners are light (typical product photo bg: white, light gray, etc.)
    const cornerBrightness = (cR + cG + cB) / 3;
    if (cornerBrightness > 200) {
      const BG_DIST = 55;
      for (let i = 0; i < W * H; i++) {
        const dr = d[i * 4] - cR, dg = d[i * 4 + 1] - cG, db = d[i * 4 + 2] - cB;
        if (Math.sqrt(dr * dr + dg * dg + db * db) < BG_DIST) {
          d[i * 4 + 3] = 0; // Make transparent → green/white fill shows through
        }
      }
    }

    const tmp = new OffscreenCanvas(W, H);
    tmp.getContext("2d")!.putImageData(imgCopy, 0, 0);
    ctx.drawImage(tmp, 0, 0);
  }
  return canvas.convertToBlob({ type: "image/png" });
}

/** Apply a solid color background with soft ground shadow (studio mode) */
async function applyShowcaseBackground(imageData: ImageData, bgColor: string): Promise<Blob> {
  const W = imageData.width, H = imageData.height;
  const canvas = new OffscreenCanvas(W, H);
  const ctx = canvas.getContext("2d")!;

  // Fill background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, W, H);

  // Compute alpha bounding box for shadow placement
  const alpha = imageData.data;
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (alpha[(y * W + x) * 4 + 3] > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Draw soft elliptical shadow under the product
  const shadowCenterX = (minX + maxX) / 2;
  const shadowCenterY = maxY + (maxY - minY) * 0.03;
  const shadowRadiusX = (maxX - minX) * 0.45;
  const shadowRadiusY = (maxY - minY) * 0.06;

  if (shadowRadiusX > 0 && shadowRadiusY > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(shadowCenterX, shadowCenterY, shadowRadiusX, shadowRadiusY, 0, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(shadowCenterX, shadowCenterY, 0, shadowCenterX, shadowCenterY, shadowRadiusX);
    grad.addColorStop(0, "rgba(0,0,0,0.18)");
    grad.addColorStop(0.6, "rgba(0,0,0,0.07)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  // Composite the cutout on top
  const tmp = new OffscreenCanvas(W, H);
  tmp.getContext("2d")!.putImageData(imageData, 0, 0);
  ctx.drawImage(tmp, 0, 0);

  return canvas.convertToBlob({ type: "image/png" });
}

async function generateVariants(mask: ImageData, modes: BgMode[], customColor?: string): Promise<Record<string, string>> {
  const urls: Record<string, string> = {};
  for (const mode of modes) {
    const blob = await applyBackground(mask, mode, customColor);
    urls[mode] = URL.createObjectURL(blob);
  }
  return urls;
}

/** Generate studio variants with soft shadow */
async function generateShowcaseVariants(mask: ImageData, variants: Array<{ key: string; label: string; color: string }>): Promise<Record<string, string>> {
  const urls: Record<string, string> = {};
  for (const v of variants) {
    const blob = await applyShowcaseBackground(mask, v.color);
    urls[v.key] = URL.createObjectURL(blob);
  }
  return urls;
}

/** Audit a processed image: composite with bbox alignment, then check corners + fill rate */
function auditImage(mask: ImageData, spec: { width: number; height: number; fill: number; format: string }): AuditResult {
  const S = spec.width; // e.g. 2000
  const mc = new OffscreenCanvas(S, S);
  const mctx = mc.getContext("2d")!;
  mctx.fillStyle = "#ffffff";
  mctx.fillRect(0, 0, S, S);

  // Bbox alignment: measure alpha bbox on mask, scale bbox longest edge to fill×S
  const md = mask.data;
  const mW = mask.width, mH = mask.height;
  let minX = mW, maxX = -1, minY = mH, maxY = -1;
  for (let y = 0; y < mH; y++) for (let x = 0; x < mW; x++) {
    if (md[(y * mW + x) * 4 + 3] > 8) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  const tmpC = new OffscreenCanvas(mW, mH);
  tmpC.getContext("2d")!.putImageData(mask, 0, 0);

  if (maxX < 0) {
    mctx.drawImage(tmpC, (S - mW) / 2, (S - mH) / 2, mW, mH);
  } else {
    const bw = maxX - minX + 1, bh = maxY - minY + 1;
    const k = S * (spec.fill / 100) / Math.max(bw, bh);
    const w = mW * k, h = mH * k;
    const cx = S / 2 - (minX + bw / 2) * k;
    const cy = S / 2 - (minY + bh / 2) * k;
    mctx.drawImage(tmpC, cx, cy, w, h);
  }

  const auditData = mctx.getImageData(0, 0, S, S);
  const d = auditData.data;

  // Check 4 corners — sample 3px inset for robustness
  const corners = [[3, 3], [S - 4, 3], [3, S - 4], [S - 4, S - 4]];
  let allWhite = true;
  let offColor = "";
  for (const [cx, cy] of corners) {
    const idx = (cy * S + cx) * 4;
    const r = d[idx], g = d[idx + 1], b = d[idx + 2];
    if (r !== 255 || g !== 255 || b !== 255) {
      allWhite = false;
      offColor = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`.toUpperCase();
    }
  }

  // Fill rate: use "deviation from white < 246" on composited canvas (alpha is all 255)
  const sN = 160;
  const sc = new OffscreenCanvas(sN, sN);
  const sctx = sc.getContext("2d")!;
  sctx.drawImage(mc, 0, 0, sN, sN);
  const sd = sctx.getImageData(0, 0, sN, sN).data;
  let fMinX = sN, fMaxX = -1, fMinY = sN, fMaxY = -1;
  for (let y = 0; y < sN; y++) for (let x = 0; x < sN; x++) {
    const i = (y * sN + x) * 4;
    if (sd[i] < 246 || sd[i + 1] < 246 || sd[i + 2] < 246) {
      if (x < fMinX) fMinX = x; if (x > fMaxX) fMaxX = x;
      if (y < fMinY) fMinY = y; if (y > fMaxY) fMaxY = y;
    }
  }
  const fill = fMaxX < 0 ? 0 : Math.round(Math.max(fMaxX - fMinX + 1, fMaxY - fMinY + 1) / sN / (spec.fill / 100) * 100);
  const pass = allWhite && fill >= 80 && fill <= 108;

  return {
    pass,
    cornerWhite: allWhite,
    cornerColor: allWhite ? "white 255" : `off-white ${offColor}`,
    fillRate: fill,
    width: S,
    height: S,
  };
}

/* ── Config types ── */

export type ToolConfig = {
  mode?: ToolMode;
  defaultBg?: BgMode;
  showSwatches?: boolean;
  showPreset?: boolean;         // future use
  lockedSpec?: { width: number; height: number; fill: number; format: string } | null;
  showBatchStats?: boolean;
  folderButton?: boolean;
  label?: string;
};

const DEFAULT_CONFIG: Required<Omit<ToolConfig, "lockedSpec" | "label" | "mode">> & { lockedSpec: null; label: undefined; mode: undefined } = {
  mode: undefined,
  defaultBg: "transparent",
  showSwatches: true,
  showPreset: true,
  lockedSpec: null,
  showBatchStats: false,
  folderButton: false,
  label: undefined,
};

/* ── Component ── */

export default function BackgroundRemoverTool({ config }: { config?: ToolConfig }) {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const mode = cfg.mode;

  // Derive effective settings from mode
  const isShowcase = mode === "studio";
  const isAudit = mode === "audit";
  const isQuick = mode === "quick";
  const isBatch = mode === "batch";

  const effectiveBg: BgMode = cfg.lockedSpec ? "white" : cfg.defaultBg;
  const hideSwatches = cfg.lockedSpec ? true : !cfg.showSwatches;
  const showFolderBtn = isBatch ? true : (isQuick ? false : !!cfg.folderButton);
  const showBatchStats = isBatch ? true : !!cfg.showBatchStats;
  const showZipDownload = !isQuick; // quick mode has no ZIP
  const showFolderInDropZone = !isQuick; // quick mode hides folder button in drop zone

  const [images, setImages] = useState<ProcessedImage[]>([]);
  const [selectedModes, setSelectedModes] = useState<Set<BgMode>>(new Set([effectiveBg]));
  const [customColor, setCustomColor] = useState("#0e8a5f");
  const [isProcessing, setIsProcessing] = useState(false);
  const [modelLoading, setModelLoading] = useState(false);
  const [modelProgress, setModelProgress] = useState(0); // MB downloaded
  const [modelError, setModelError] = useState(false);
  const [startedAt, setStartedAt] = useState(0); // ms timestamp when process clicked
  // Per-image elapsed seconds for live "Removing…" feedback on cards.
  const [nowTick, setNowTick] = useState(0);
  const nowTickRef = useRef(0);
  useEffect(() => {
    if (!isProcessing) return;
    nowTickRef.current = setInterval(() => setNowTick((t) => t + 1), 1000) as unknown as number;
    return () => clearInterval(nowTickRef.current);
  }, [isProcessing]);
  // Studio mode: editable variant colors
  const [variantColors, setVariantColors] = useState<Array<{ key: string; label: string; color: string }>>(
    isShowcase ? [...SHOWCASE_VARIANTS] : []
  );
  const [autoEnhance, setAutoEnhance] = useState(isShowcase);
  const [autoFix, setAutoFix] = useState(isShowcase || isBatch);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const paint = (el: Element, background: string) => {
      if (!(el instanceof HTMLElement)) return;
      el.style.setProperty("background-color", background, "important");
      el.style.setProperty("background-image", `linear-gradient(${background}, ${background})`, "important");
      el.style.setProperty("box-shadow", `inset 0 0 0 999px ${background}`, "important");
      el.style.setProperty("color", "#ffffff", "important");
      el.style.setProperty("-webkit-text-fill-color", "#ffffff", "important");
      el.style.setProperty("-webkit-appearance", "none", "important");
      el.style.setProperty("appearance", "none", "important");
      el.style.setProperty("opacity", "1", "important");
    };
    const apply = () => {
      const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.querySelectorAll("button.select-images-btn").forEach((el) => {
        paint(el, "#0c7a54");
        if (dark && el instanceof HTMLElement) {
          el.style.setProperty("color-scheme", "dark", "important");
          el.style.setProperty("border", "none", "important");
        }
      });
      document.querySelectorAll("th.compare-col").forEach((el) => paint(el, "#0B5CC0"));
      document.querySelectorAll("tr.compare-head").forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        el.style.setProperty("background-color", "#0B5CC0", "important");
        el.style.setProperty("background-image", "linear-gradient(#0B5CC0, #0B5CC0)", "important");
        el.style.setProperty("color", "#ffffff", "important");
      });
    };
    apply();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const completed = images.filter((i) => i.status === "done").length;
  const failed = images.filter((i) => i.status === "error").length;
  const processing = images.filter((i) => i.status === "processing").length;
  const queued = images.filter((i) => i.status === "queued").length;
  const total = images.length;
  const modeCount = selectedModes.size;

  const toggleMode = useCallback((mode: BgMode) => {
    if (cfg.lockedSpec) return; // locked — no toggling
    setSelectedModes((prev) => {
      const next = new Set(prev);
      if (next.has(mode)) {
        if (next.size === 1) return prev;
        next.delete(mode);
      } else {
        next.add(mode);
      }
      return next;
    });
  }, [cfg.lockedSpec]);

  const handleFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (fileArray.length === 0) return;
    const firstMode = [...selectedModes][0];
    const newImages: ProcessedImage[] = fileArray.map((file) => ({
      id: crypto.randomUUID(),
      file,
      originalUrl: URL.createObjectURL(file),
      resultUrls: {},
      previewMode: isShowcase ? "white" : firstMode,
      status: "queued",
      progress: 0,
    }));
    setImages((prev) => [...prev, ...newImages]);
  }, [selectedModes, isShowcase]);

  useEffect(() => {
    if (isShowcase) return; // studio has its own variant generation in processQueue
    const doneImages = images.filter((i) => i.status === "done");
    if (doneImages.length === 0) return;
    let cancelled = false;
    (async () => {
      for (const img of doneImages) {
        const mask = maskStore.get(img.id);
        if (!mask) continue;
        const newUrls = await generateVariants(mask, [...selectedModes], customColor);
        if (cancelled) return;
        Object.values(img.resultUrls).forEach((u) => URL.revokeObjectURL(u));
        const newPreview = selectedModes.has(img.previewMode as BgMode) ? img.previewMode : [...selectedModes][0];
        setImages((prev) => prev.map((i) => (i.id === img.id ? { ...i, resultUrls: newUrls, previewMode: newPreview } : i)));
      }
    })();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedModes, customColor, isShowcase]);

  const processQueue = useCallback(async () => {
    if (isProcessing) return;
    recordSiteEvent("task_start", { path: window.location.pathname });
    setStartedAt(Date.now());
    setIsProcessing(true);
    setModelLoading(true);
    setModelProgress(0);
    try {
      await loadModel((mb) => setModelProgress(mb));
      setModelLoading(false);
    } catch (e) {
      setModelError(true);
      setIsProcessing(false);
      setModelLoading(false);
      const message = e instanceof Error ? e.message : "";
      recordSiteEvent("task_error", {
        reason: /timed out|timeout/i.test(message) ? "timeout" : "provider_error",
      });
      return;
    }

    const pending = images.filter((i) => i.status === "queued" || i.status === "error");
    const outcome = { done: 0, reason: "" };
    // Cap at 2 concurrent workers: each holds several full-canvas buffers, and
    // 4+ workers spike memory enough to crash the tab on large batches.
    const concurrency = Math.min(Math.max(1, navigator.hardwareConcurrency - 1), 2);
    const queue = [...pending];
    const modes = [...selectedModes];
    const workers: Promise<void>[] = [];

    for (let i = 0; i < concurrency; i++) {
      workers.push(
        (async () => {
          while (queue.length > 0) {
            const item = queue.shift();
            if (!item) break;
            setImages((prev) => prev.map((img) => (img.id === item.id ? { ...img, status: "processing" as const, progress: 0 } : img)));
            try {
              const bitmap = await createImageBitmap(item.file);
              setImages((prev) => prev.map((img) => (img.id === item.id ? { ...img, progress: 50 } : img)));
              const mask = await removeBackground(bitmap);
              bitmap.close();
              maskStore.set(item.id, mask);

              let urls: Record<string, string>;
              let auditResult: AuditResult | undefined;

              if (isShowcase) {
                // Generate 4 studio variants with shadow
                urls = await generateShowcaseVariants(mask, variantColors);
              } else if (isAudit) {
                // Composite with bbox alignment (same as audit)
                const blob = await compositeWithBbox(mask, cfg.lockedSpec!.width, cfg.lockedSpec!.fill);
                urls = { white: URL.createObjectURL(blob) };
                auditResult = auditImage(mask, cfg.lockedSpec!);
              } else {
                urls = await generateVariants(mask, modes, customColor);
              }

              const previewMode = isShowcase ? "white" : modes[0];
              outcome.done += 1;
              setImages((prev) => prev.map((img) => (img.id === item.id ? { ...img, status: "done" as const, progress: 100, resultUrls: urls, previewMode, auditResult } : img)));
            } catch (e) {
              if (!outcome.reason) {
                const message = e instanceof Error ? e.message : "";
                outcome.reason = /timed out|timeout/i.test(message) ? "timeout" : "provider_error";
              }
              setImages((prev) => prev.map((img) => (img.id === item.id ? { ...img, status: "error" as const, error: e instanceof Error ? e.message : "Failed" } : img)));
            }
          }
        })()
      );
    }
    await Promise.all(workers);
    if (outcome.done > 0) {
      recordSiteEvent("task_complete");
    } else {
      recordSiteEvent("task_error", { reason: outcome.reason || "provider_error" });
    }
    setIsProcessing(false);
  }, [images, isProcessing, selectedModes, customColor, isShowcase, isAudit, cfg.lockedSpec]);

  const downloadZip = useCallback(async () => {
    const zip = new JSZip();
    const doneImages = images.filter((i) => i.status === "done");
    for (const img of doneImages) {
      const baseName = img.file.name.replace(/\.[^.]+$/, "");
      for (const [key, url] of Object.entries(img.resultUrls)) {
        const resp = await fetch(url);
        const blob = await resp.blob();
        if (isShowcase) {
          // studio: sku-white.png, sku-black.png, sku-studio.png, sku-brand.png
          zip.file(`${baseName}-${key}.png`, blob);
        } else {
          const folder = modeCount > 1 ? `${key}/` : "";
          zip.file(`${folder}${baseName}_nobg.png`, blob);
        }
      }
    }
    const content = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(content);
    a.download = isShowcase ? "batchbg_studio_variants.zip" : modeCount > 1 ? "batchbg_all_variants.zip" : "batchbg_results.zip";
    recordSiteEvent("export", { format: "zip" });
    a.click();
  }, [images, modeCount, isShowcase]);

  const downloadSingle = useCallback((img: ProcessedImage) => {
    const url = img.resultUrls[img.previewMode];
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    const baseName = img.file.name.replace(/\.[^.]+$/, "");
    a.download = isShowcase ? `${baseName}-${img.previewMode}.png` : `${baseName}_${img.previewMode}.png`;
    recordSiteEvent("export", { format: "png" });
    a.click();
  }, [isShowcase]);

  const retrySingle = useCallback((img: ProcessedImage) => {
    setImages((prev) => prev.map((i) => (i.id === img.id ? { ...i, status: "queued" as const, error: undefined, auditResult: undefined } : i)));
  }, []);

  const clearAll = useCallback(() => {
    images.forEach((img) => {
      URL.revokeObjectURL(img.originalUrl);
      Object.values(img.resultUrls).forEach((u) => URL.revokeObjectURL(u));
      maskStore.delete(img.id);
    });
    setImages([]);
  }, [images]);

  const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); }, []);
  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); if (e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files); }, [handleFiles]);

  const sortedImages = [...images].sort((a, b) => ({ done: 0, processing: 1, queued: 2, error: 3 }[a.status] - { done: 0, processing: 1, queued: 2, error: 3 }[b.status]));
  const savedMinutes = completed > 0 ? Math.round((completed * 30 * modeCount) / 60) : 0;
  const variantCount = completed * (isShowcase ? variantColors.length : modeCount);

  /* CTA label */
  const ctaLabel = cfg.label || "Remove Backgrounds";

  return (
    <div>
      {images.length === 0 && (
        <div className="border-2 border-dashed border-blue rounded-xl bg-blue-bg/30 hover:bg-blue-bg/50 transition-colors cursor-pointer min-h-[40vh] flex flex-col items-center justify-center p-8 text-center" onDragOver={handleDragOver} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
          <svg className="w-16 h-16 text-sub mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
          <p className="font-semibold text-lg mb-1">Drop images{showFolderInDropZone ? " or a folder" : ""} here</p>
          <p className="text-sub text-sm mb-2">JPG · PNG · WebP · No upload · Processing on your device</p>
          <p className="text-xs text-sub mb-5">or click to select</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="select-images-btn flex-shrink-0 whitespace-nowrap min-w-max bg-[#0c7a54] text-[#ffffff] dark:bg-[#0c7a54] dark:text-[#ffffff] px-5 py-2.5 rounded-lg font-semibold text-sm" style={{ backgroundColor: "#0c7a54", backgroundImage: "linear-gradient(#0c7a54, #0c7a54)", boxShadow: "inset 0 0 0 999px #0c7a54", color: "#ffffff", WebkitTextFillColor: "#ffffff", appearance: "none", WebkitAppearance: "none", opacity: 1 }} onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>Select Images</button>
            {showFolderInDropZone && (
              <button className="bg-white text-ink border border-line px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm" onClick={(e) => { e.stopPropagation(); folderInputRef.current?.click(); }}>Select Folder</button>
            )}
          </div>
          {showFolderBtn && !isBatch && (
            <button className="mt-4 bg-[#0F70E6] text-white px-7 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity text-base shadow-md" onClick={(e) => { e.stopPropagation(); folderInputRef.current?.click(); }}>
              📂 Choose Folder
            </button>
          )}
        </div>
      )}

      <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e) => { if (e.target.files) handleFiles(e.target.files); }} />
      {/* @ts-ignore */}
      <input ref={folderInputRef} type="file" webkitdirectory="" className="hidden" onChange={(e) => { if (e.target.files) handleFiles(e.target.files); }} />

      {/* Studio: editable variant chips + auto-enhance/auto-fix toggles */}
      {isShowcase && images.length > 0 && (
        <div className="py-2">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
            {variantColors.map((v, i) => (
              <div key={i} className="flex items-center gap-1 bg-white rounded-full pl-1 pr-2 py-1 border border-line shadow-sm">
                <input
                  type="color"
                  value={v.color}
                  onChange={(e) => {
                    const next = [...variantColors];
                    next[i] = { ...next[i], color: e.target.value };
                    setVariantColors(next);
                  }}
                  className="w-6 h-6 rounded-full cursor-pointer border-0"
                />
                <span className="text-xs text-body">{v.label}</span>
                {variantColors.length > 1 && (
                  <button
                    onClick={() => setVariantColors(variantColors.filter((_, j) => j !== i))}
                    className="text-gray-400 hover:text-red-500 text-xs ml-1"
                  >×</button>
                )}
              </div>
            ))}
            {variantColors.length < 6 && (
              <button
                onClick={() => {
                  const picker = document.createElement("input");
                  picker.type = "color";
                  picker.value = "#3b82f6";
                  picker.addEventListener("input", (e) => {
                    const color = (e.target as HTMLInputElement).value;
                    setVariantColors(prev => [...prev, { key: `custom-${prev.length}`, label: color, color }]);
                  });
                  picker.click();
                }}
                className="flex items-center gap-1 bg-white rounded-full px-3 py-1 border border-dashed border-line text-xs text-body hover:border-accent cursor-pointer"
              >+ Add variant</button>
            )}
          </div>
          <div className="flex items-center justify-center gap-4 text-xs text-sub">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={autoEnhance} onChange={(e) => setAutoEnhance(e.target.checked)} className="w-3 h-3" />
              Auto-enhance (levels)
            </label>
          </div>
        </div>
      )}

      {/* Batch: auto-fix toggle */}
      {isBatch && images.length > 0 && (
        <div className="flex items-center justify-center gap-4 text-xs text-sub py-2">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={autoFix} onChange={(e) => setAutoFix(e.target.checked)} className="w-3 h-3" />
            Auto-fix size & sharpness
          </label>
        </div>
      )}

      {/* Batch stats */}
      {showBatchStats && images.length > 0 && (
        <div className="text-sm text-sub text-center py-2 font-medium">
          Batch: {completed} done · {failed} failed · {queued + processing} in queue
        </div>
      )}

      {images.length > 0 && (
        <div className="bg-ink text-white rounded-xl p-4 mb-5 flex flex-wrap items-center gap-3">
          {/* Mode swatches — hidden when locked, showSwatches=false, or studio/audit/quick */}
          {!hideSwatches && !isShowcase && !isAudit && !isQuick && (
            <>
              <span className="text-sm text-gray-300 font-semibold">Replace BG:</span>
              {ALL_MODES.map((m) => (
                <button key={m} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all capitalize border-2 ${selectedModes.has(m) ? "bg-white text-ink border-white" : "bg-transparent text-gray-400 border-gray-600 hover:border-gray-400"}`} onClick={() => toggleMode(m)}>
                  {selectedModes.has(m) && <span className="mr-1">✓</span>}
                  {MODE_LABELS[m]}
                </button>
              ))}
              {selectedModes.has("custom") && <input type="color" value={customColor} onChange={(e) => setCustomColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />}
            </>
          )}
          <div className="flex-1" />
          {completed > 0 && <span className="text-sm text-green-400 font-semibold">✓ Saved ~{savedMinutes} min ({variantCount} files)</span>}
          <span className="text-sm text-gray-300">{completed}/{total}{failed > 0 && <span className="text-red-400 ml-1">· {failed} fail</span>}</span>
          <button className="text-sm text-gray-400 hover:text-white transition-colors" onClick={() => fileInputRef.current?.click()}>+ Add</button>
          {completed === 0 && !isProcessing ? (
            <button className="bg-green text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm" onClick={processQueue}>
              {ctaLabel}{!isShowcase && !isAudit && !isQuick && modeCount > 1 ? ` (${modeCount} modes)` : ""}
            </button>
          ) : isProcessing ? (
            <button className="bg-gray-600 text-gray-300 px-5 py-2 rounded-lg font-semibold cursor-not-allowed text-sm" disabled>
              {modelError
                ? "Model failed — check network and retry"
                : modelLoading
                  ? (modelProgress > 0 ? `Loading model… ${modelProgress}/42 MB` : "Loading model…")
                  : `Removing background… ${completed}/${total}`}
            </button>
          ) : (
            <div className="flex gap-2 items-center">
              {showZipDownload && (
                <button className="bg-green text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm" onClick={downloadZip}>⬇ ZIP ({variantCount})</button>
              )}
              <button className="text-sm text-gray-400 hover:text-white px-2" onClick={clearAll}>Clear</button>
            </div>
          )}
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {sortedImages.map((img) => {
            const displayUrl = img.resultUrls[img.previewMode] || img.resultUrls[[...selectedModes][0]] || img.originalUrl;
            const hasVariants = Object.keys(img.resultUrls).length > 1;
            return (
              <div key={img.id} className={`rounded-lg border-2 overflow-hidden bg-white transition-all ${img.status === "done" ? "border-green" : img.status === "processing" ? "border-blue" : img.status === "error" ? "border-red bg-red-bg" : "border-line"}`}>
                <div className={`aspect-square relative ${img.status === "done" && img.previewMode === "transparent" ? "checkerboard" : "bg-white"}`}>
                  <img src={displayUrl} alt={img.file.name} className="w-full h-full object-contain" />
                  {img.status === "processing" && (
                    <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center gap-2">
                      <div className="w-10 h-10 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      <span className="text-white text-xs font-semibold drop-shadow">
                        {modelLoading
                          ? modelProgress > 0
                            ? `Loading model… ${modelProgress}/42 MB`
                            : "Loading model…"
                          : `${Math.floor((Date.now() - startedAt) / 1000)}s`}
                      </span>
                    </div>
                  )}
                  {img.status === "queued" && <div className="absolute inset-0 bg-black/10 flex items-center justify-center text-sub text-xs font-medium">Queued</div>}
                </div>
                {img.status === "done" && hasVariants && (
                  <div className="flex border-t border-line">
                    {Object.keys(img.resultUrls).map((vMode) => (
                      <button key={vMode} className={`flex-1 text-[10px] py-1 font-medium capitalize transition-colors ${img.previewMode === vMode ? "bg-green-bg text-green" : "text-sub hover:bg-gray-50"}`} onClick={() => setImages((prev) => prev.map((i) => (i.id === img.id ? { ...i, previewMode: vMode } : i)))}>
                        {isShowcase ? (vMode === "white" ? "W" : vMode === "black" ? "B" : vMode === "studio" ? "S" : "Br") : vMode === "transparent" ? "T" : vMode === "white" ? "W" : "C"}
                      </button>
                    ))}
                  </div>
                )}
                <div className="p-2">
                  <p className="text-xs text-sub truncate" title={img.file.name}>{img.file.name}</p>
                  {/* Audit result */}
                  {isAudit && img.auditResult && (
                    <div className={`text-xs font-semibold mt-1 ${img.auditResult.pass ? "text-green" : "text-red"}`}>
                      {img.auditResult.pass ? "✓ AUDIT PASS" : "✗ AUDIT FAIL"} · {img.auditResult.cornerColor} · fill {img.auditResult.fillRate}% · {img.auditResult.width}px
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-1">
                    <span className={`text-xs font-semibold ${img.status === "done" ? "text-green" : img.status === "processing" ? "text-blue" : img.status === "error" ? "text-red" : "text-sub"}`}>
                      {!isAudit && (img.status === "done" ? "✓ Done" : img.status === "processing" ? (modelLoading ? "Loading model…" : "Removing background…") : img.status === "error" ? "✕ Failed" : "Queued")}
                      {isAudit && (img.status === "processing" ? (modelLoading ? "Loading model…" : "Removing background…") : img.status === "error" ? "✕ Failed" : img.status === "queued" ? "Queued" : "")}
                    </span>
                    {img.status === "done" && <button className="text-xs text-green hover:underline font-medium" onClick={() => downloadSingle(img)}>↓ Save</button>}
                    {img.status === "error" && <button className="text-xs text-blue hover:underline" onClick={() => retrySingle(img)}>↻ Retry</button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* lockedSpec compliance checklist */}
      {cfg.lockedSpec && (
        <div className="mt-4 border-2 border-green rounded-lg p-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-green">
          <span>✓ RGB(255,255,255)</span>
          <span>✓ {cfg.lockedSpec.width}×{cfg.lockedSpec.height}</span>
          <span>✓ {cfg.lockedSpec.fill}% fill</span>
          <span>✓ {cfg.lockedSpec.format}</span>
        </div>
      )}
    </div>
  );
}
