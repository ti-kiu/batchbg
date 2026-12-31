import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Troubleshooting — BatchBG Errors, Memory Limits & Export Fixes",
  description:
    "Fix common BatchBG problems: WebAssembly compatibility errors, browser memory limits with large batches, interrupted ZIP downloads, transparent PNG export issues, and EXIF rotation surprises. Step-by-step fixes plus FAQ.",
  keywords:
    "batchbg troubleshooting, background remover not working, webassembly not supported, browser memory limit images, zip download interrupted, transparent png export wrong",
  alternates: { canonical: "https://batchbg.com/troubleshooting/" },
  openGraph: {
    title: "Troubleshooting — Every Known BatchBG Problem and Its Fix",
    description:
      "WebAssembly compatibility, batch-size memory limits, ZIP interruptions, transparent PNG and EXIF orientation issues — practical fixes for every known failure mode.",
    url: "https://batchbg.com/troubleshooting/",
    siteName: "BatchBG",
    type: "article",
  },
};

export default function Troubleshooting() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Troubleshooting", url: "https://batchbg.com/troubleshooting/" }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading font-bold text-3xl text-ink mb-6">Troubleshooting BatchBG</h1>

        <p className="text-sub leading-relaxed mb-4">
          BatchBG runs entirely in your browser, which means nearly every problem you can hit has a browser-side cause and a browser-side fix — no server status page to check, no support ticket to wait on. This guide covers every failure mode we know about, ordered by how often users report them. Work through the section that matches your symptom; each one explains the cause first, because knowing why it happened tells you whether the fix will hold for your whole batch or just one image.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">1. WebAssembly Compatibility Errors</h2>
        <p className="text-sub leading-relaxed mb-4">
          <strong>Symptom:</strong> the tool never becomes usable, or you see a message about WebAssembly (WASM) being unavailable.<br />
          <strong>Cause:</strong> the segmentation model is compiled to WebAssembly and executed in-browser. Any browser from roughly 2017 onward supports it, but it can be disabled or blocked:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Check the browser itself first.</strong> Use a current Chrome, Edge, Firefox, or Safari. If you are on an managed/corporate device, your administrator may have disabled WebAssembly via policy — test in a personal browser profile.</li>
          <li><strong>Privacy extensions.</strong> Hardened configurations (uBlock Origin in hard mode, NoScript, some corporate filters) can block worker scripts or WASM compilation. Disable the extension for this site and reload.</li>
          <li><strong>Verify WASM is live:</strong> open the browser console (F12 → Console) on any page and type <code>typeof WebAssembly</code>. If it prints <code>&quot;undefined&quot;</code>, WebAssembly is unavailable in this browser — no settings inside BatchBG can fix that; switch browsers.</li>
          <li><strong>iOS quirk:</strong> all iOS browsers use WebKit under the hood. If Safari fails on an iPhone/iPad, Chrome on the same device will fail identically — update iOS instead.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">2. Browser Memory Limits with Large Batches</h2>
        <p className="text-sub leading-relaxed mb-4">
          <strong>Symptom:</strong> after processing several images the tab slows, the fan spins up, Chrome shows &quot;Aw, Snap&quot; or &quot;This page can&apos;t load&quot;, or later images fail while the first few succeeded.<br />
          <strong>Cause:</strong> each image&apos;s mask is held in memory so you can review and re-export it. A full-resolution RGBA mask for a 4000×3000 photo is roughly 48MB; ten of those approaches half a gigabyte, and browser tabs have hard memory ceilings (typically 1–4GB depending on browser and device).
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Batch in chunks of 8–15 images on desktop.</strong> Process a chunk, download the ZIP, clear the queue, then load the next chunk. For a 100-image job this is six to twelve short runs — still far faster than one-at-a-time tools.</li>
          <li><strong>On mobile, keep batches to ~8 images.</strong> Phone browsers enforce much tighter per-tab memory.</li>
          <li><strong>The mask cap works in your favor.</strong> Stored masks are compressed to a 2048px longest side before being kept — this is what makes hundred-image jobs survivable at all. Do not expect stored masks to exceed the source resolution for very large photos; exports re-apply from the capped mask.</li>
          <li><strong>If even 8 images crash:</strong> close other tabs (they share the memory budget on some browsers), then reduce source resolution — a 6000px camera original downscaled to 3000px before processing cuts mask memory by roughly half with no visible quality loss for marketplace use.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">3. ZIP Download Interrupted or Empty</h2>
        <p className="text-sub leading-relaxed mb-4">
          <strong>Symptom:</strong> the ZIP stops partway, arrives smaller than expected, won&apos;t open, or contains fewer files than processed.<br />
          <strong>Cause:</strong> the ZIP is assembled in-memory and handed to the browser as a single download — so an interrupted download is usually a browser-level event, not a BatchBG bug:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Don&apos;t navigate away or close the tab</strong> while the ZIP is being generated. For large batches, generation itself takes a few seconds after you click.</li>
          <li><strong>Check your disk space.</strong> The browser needs free space roughly equal to the ZIP size (transparent PNGs are large — often 2–5× the original JPEGs).</li>
          <li><strong>Retry once before troubleshooting.</strong> Single interrupted transfers are almost always transient network/storage-manager hiccups. A second attempt that also fails indicates a real cause: antivirus real-time scanning intercepting large downloads (add an exception), or a proxy/VPN dropping long transfers (try without it).</li>
          <li><strong>Fewer files than expected in the ZIP:</strong> images that failed inference are skipped, not silently embedded — check the on-page per-image status before exporting, and re-run the failed ones.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">4. Transparent PNG Export Problems</h2>
        <p className="text-sub leading-relaxed mb-4">
          <strong>Symptom:</strong> the exported PNG has a white background instead of transparency, or the cutout edges look wrong.<br />
          <strong>Cause:</strong> usually the format or the viewer, not the cutout:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Check the export format.</strong> JPEG cannot store transparency — a &quot;transparent&quot; image saved as JPEG gets flattened onto white. Export as PNG (or WebP) for transparency. Our <a href="/blog/what-file-format-keeps-transparent-background/" className="text-accent hover:underline">format guide</a> covers which platforms accept which.</li>
          <li><strong>Check the viewer.</strong> Windows Photos, many Android galleries, and some preview panes render transparent areas as white. The transparency is there. Open the file in Chrome, Photoshop, or GIMP to confirm — a proper viewer shows a checkerboard behind the subject.</li>
          <li><strong>Edge halos or background-colored fringes:</strong> a thin fringe of old background color around the subject is the classic semi-transparent-edge artifact. BatchBG applies de-fringe processing automatically; if you still see fringing on a specific image, it usually means the model partially misread the subject boundary — try a source photo with more subject/background contrast (see <a href="/how-we-test/" className="text-accent hover:underline">how we test</a> for the model&apos;s verified limits).</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">5. EXIF Orientation: Rotated or Sideways Results</h2>
        <p className="text-sub leading-relaxed mb-4">
          <strong>Symptom:</strong> the processed image comes out rotated 90°, or upright in the browser but sideways after download.<br />
          <strong>Cause:</strong> phones and cameras store pixels in one orientation and a rotation hint (EXIF Orientation tag) separately. Browsers may auto-rotate for display while raw pixel data stays sideways — and export pipelines differ in whether they honor the hint:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Prefer JPEGs straight from the camera app over screenshots of them.</strong> Screenshots strip EXIF but add their own re-compression; original JPEGs carry a clean, standard orientation tag.</li>
          <li><strong>If results consistently rotate:</strong> open the source once in any image editor, rotate to the correct orientation and re-save (this bakes the rotation into the pixels and clears the EXIF hint), then batch-process the re-saved files.</li>
          <li><strong>Bulk check:</strong> if one shooting session produced hundreds of rotated files, fix one, confirm the fix, then re-save the rest the same way before processing — this is the only step that must happen before batch removal, because the model reads raw pixels, not display orientation.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Why is my first visit so slow?",
              a: "The 42MB segmentation model downloads on first visit (in four parallel shards with a progress counter), then caches in your browser permanently. Second visits load it from cache in a second or two. A private/incognito window always re-downloads because its cache is isolated and wiped. See how-we-test for the full loading and caching mechanism.",
            },
            {
              q: "The model loaded but processing seems stuck at 0%.",
              a: "First inference includes one-time WebAssembly compilation, which can take 5–15 seconds on older machines — it looks like nothing is happening. If it stays stuck past 30 seconds, check the console (F12) for errors; a blocked worker script (extension or corporate policy) is the most common cause. Reload with extensions disabled to confirm.",
            },
            {
              q: "Can I run 500 images in one go?",
              a: "Technically you can queue them, but you shouldn't: memory math in section 2 says the browser will give out long before the queue finishes. Chunk the job — 8–15 images per run on desktop, download each ZIP, clear, repeat. Fifty chunks of an hour-long job is worse than ten five-minute runs.",
            },
            {
              q: "Does BatchBG upload my images when processing fails?",
              a: "No. There is no upload path in the tool at all — that is the architecture, not a setting. A failed image fails locally; the most it ever sends over the network is the model download and anonymous analytics page events. If a cutout looks wrong, the fix is a better source photo or the browser-side adjustments in this guide.",
            },
            {
              q: "My cutout has holes in the middle of the subject — is that a bug?",
              a: "It can be. If the subject has genuinely transparent or same-color regions (glass, lace, a white shirt on white), the model may legitimately mark interior areas as background — see the limits page. If it happens on a normal opaque subject with good contrast, it is a genuine model miss: re-run that image once (results are deterministic, but a fresh run rules out a processing race), and if it persists, send us the image description via the contact page with your browser and OS.",
            },
          ].map((faq, i) => (
            <details key={i} className="bg-white rounded-xl border border-line p-5 group">
              <summary className="font-heading font-semibold text-ink cursor-pointer list-none flex items-center justify-between">
                {faq.q}{" "}
                <span className="text-sub group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-sub text-sm mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="text-sub leading-relaxed mt-10">
          Still stuck? The <a href="/contact/" className="text-accent hover:underline">contact page</a> lists exactly what to tell us (browser version, OS, image format, batch size) so we can reproduce your issue — and <a href="/how-we-test/" className="text-accent hover:underline">how we test</a> explains the model limits that no troubleshooting step can bypass.
        </p>
      </article>
    </>
  );
}
