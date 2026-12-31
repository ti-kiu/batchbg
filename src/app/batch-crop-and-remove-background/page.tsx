import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Batch Crop and Remove Background — One Workflow for Product Photos",
  description:
    "Crop and remove backgrounds from many product photos in one batch workflow: marketplace aspect ratios (1:1, 4:5, 16:9), batch naming that survives the trip, transparent PNG cropping pitfalls, and 5 FAQ.",
  keywords:
    "batch crop and remove background, crop then remove background bulk, batch image crop transparent png, product photo crop 1:1 4:5, marketplace aspect ratio batch",
  alternates: { canonical: "https://batchbg.com/batch-crop-and-remove-background/" },
  openGraph: {
    title: "Batch Crop and Remove Background — One Workflow",
    description:
      "The right order (remove background first, crop second), the marketplace ratio cheat sheet, batch naming rules, and the transparent PNG cropping pitfalls nobody warns you about.",
    url: "https://batchbg.com/batch-crop-and-remove-background/",
    siteName: "BatchBG",
    type: "article",
  },
};

export default function BatchCropAndRemoveBackground() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Batch Crop and Remove Background", url: "https://batchbg.com/batch-crop-and-remove-background/" }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading font-bold text-3xl text-ink mb-6">
          Batch Crop and Remove Background — In One Pass
        </h1>

        <p className="text-sub leading-relaxed mb-4">
          Two operations, one folder of product photos: strip the backgrounds, and crop everything to a consistent frame. Done in the wrong order, both go wrong. This page is the workflow: which order and why, the aspect ratios each marketplace actually enforces, how to keep filenames mapped to the right products through the pipeline, and the transparency traps that make cropped PNGs look broken even when the cutout was perfect.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">The Order Matters: Remove Background First, Crop Second</h2>
        <p className="text-sub leading-relaxed mb-4">
          Cropping first and removing the background afterward feels natural — you frame the shot, then clean it. It is the wrong order for batch work, for two reasons:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Background removal sees context.</strong> Segmentation models score subject boundaries partly from background contrast. A tight crop that slices through the subject (a shoe heel touching the frame edge, a model&apos;s elbow out of frame) removes exactly the contextual edges the model uses — cutout quality drops on cropped sources. Removing the background first means the model always sees the full subject.</li>
          <li><strong>The cutout tells you where to crop.</strong> After background removal you know the subject&apos;s exact bounding box — so the crop can be computed per-image to keep the subject centered and consistently framed, instead of guessing from the original composition, which varies shot to shot.</li>
        </ul>
        <p className="text-sub leading-relaxed mb-6">
          So the pipeline is: <strong>remove background → (optionally auto-frame to subject) → crop to target ratio → export</strong>. BatchBG&apos;s tools keep the subject centered during both steps, and everything runs in your browser — no uploads between stages.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">The Marketplace Ratio Cheat Sheet</h2>
        <p className="text-sub leading-relaxed mb-4">
          &quot;Crop to 1:1&quot; is where most batch jobs quietly go wrong, because marketplaces don&apos;t agree on the ratio, and some change their minds by category. The current, documented requirements:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-line">
            <thead>
              <tr className="bg-[#F4EFE7] text-left">
                <th className="p-3 border-b border-line">Platform</th>
                <th className="p-3 border-b border-line">Main image</th>
                <th className="p-3 border-b border-line">Ratio &amp; notes</th>
              </tr>
            </thead>
            <tbody className="text-sub">
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Amazon</td><td className="p-3 border-b border-line">≥1600px longest side (zoom requirement); 2000×2000 recommended</td><td className="p-3 border-b border-line">1:1 expected for main image; product must fill ≥85% of frame</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Shopify</td><td className="p-3 border-b border-line">Up to 4472×4472 px (20MP); 2048×2048 square is the practical sweet spot</td><td className="p-3 border-b border-line">1:1 for product cards and consistent grid display</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Etsy</td><td className="p-3 border-b border-line">≥2000px wide recommended; first image shows as thumbnail</td><td className="p-3 border-b border-line">Varies by listing type; landscape 4:3 and 16:9 common for listings, 1:1 for shop icons</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Instagram feed</td><td className="p-3 border-b border-line">1080px wide</td><td className="p-3 border-b border-line">1:1 (1080×1080), 4:5 portrait (1080×1350, tallest allowed), or 16:9 cropped by the feed</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Generic social/ads</td><td className="p-3 border-b border-line">1080–1200px wide</td><td className="p-3 border-b border-line">16:9 for link cards and YouTube thumbs (1280×720); 4:5 for feed prominence</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sub leading-relaxed mb-6">
          One number worth memorizing: <strong>4:5 beats 1:1 on Instagram</strong> — the portrait frame occupies more screen area in the feed for the same 1080px width. For marketplace listings, 1:1 with the subject filling 85% of the frame is the safe universal. When a mixed batch needs several ratios, crop once at the largest (2000×2000 master) and derive smaller variants — never upscale crops.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Batch Naming: Keep the Map Intact</h2>
        <p className="text-sub leading-relaxed mb-4">
          A 200-image batch that arrives back as <code>img_0001.png</code> through <code>img_0200.png</code> is a mapping nightmare. The whole point of batch processing is that your filenames are your product IDs — SKU codes, marketplace listing numbers, or at minimum descriptive names like <code>red-sneaker-side.jpg</code>. The rules that keep the map intact:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Fix names before processing.</strong> BatchBG preserves input filenames through cutout, crop, and ZIP export. Renaming afterward means matching processed files to products by eye — do the renaming once, up front.</li>
          <li><strong>Use one suffix convention.</strong> If the pipeline appends a marker (<code>-cutout</code>, <code>-2000</code>), let it: sorting alphabetically then keeps originals and outputs adjacent, and you can verify completeness with a file count — 200 in, 200 out.</li>
          <li><strong>Avoid characters that break uploads.</strong> Spaces, ampersands, accented characters, and emoji in filenames survive your desktop but occasionally break marketplace uploaders and CDNs. Stick to letters, digits, hyphens, underscores.</li>
          <li><strong>One folder per destination.</strong> If the same source feeds Amazon (JPEG, white bg) and Instagram (PNG, 4:5), run two export passes into two folders rather than mixing formats in one ZIP.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Transparent PNG Cropping: The Pitfalls</h2>
        <p className="text-sub leading-relaxed mb-4">
          Cropping a transparent PNG is where batches develop invisible defects — the file looks fine in the browser and wrong in the listing. Four traps:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Crop can clip the alpha, not just the pixels.</strong> A crop box that touches the subject&apos;s edge cuts off semi-transparent boundary pixels, leaving a hard, jagged edge on one side. Leave a margin of 2–3% of frame width around the subject in the crop box.</li>
          <li><strong>JPEG flattens transparency to black — or to white, depending on the encoder.</strong> A transparent PNG cropped and saved as JPEG doesn&apos;t get a white fill by law; some pipelines fill with black. This is the single most common &quot;my product photo turned half black&quot; report. If the destination needs a JPEG, composite onto explicit white before saving.</li>
          <li><strong>Checkerboard &quot;shows up&quot; in thumbnails.</strong> Some tools bake a literal checkerboard pattern into exported pixels. A real transparent PNG shows checkerboard only in editors, and marketplaces display it over their own background. Test one output at the destination before batch-exporting all of them.</li>
          <li><strong>PNG size explodes after transparent crops.</strong> A 2000×2000 transparent PNG of a detailed product can run 2–6MB versus 300–600KB for the source JPEG. If an upload limit (Shopify&apos;s 20MB per image, Etsy&apos;s 1MB for some slots) starts rejecting files, run the PNGs through the <a href="/batch-image-compressor/" className="text-accent hover:underline">batch compressor</a> — it preserves alpha while cutting weight.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">The Complete Workflow, Start to Finish</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li><strong>Name and orient sources.</strong> Descriptive filenames (SKU-based), EXIF rotation baked in, one folder per batch run.</li>
          <li><strong>Remove backgrounds in browser.</strong> Chunk the folder into 8–15-image runs, export each chunk&apos;s ZIP, clear, repeat — transparent PNGs come back with original filenames preserved.</li>
          <li><strong>Crop to the destination ratio.</strong> Square 1:1 masters at 2000×2000 for marketplaces; re-crop from the same cutouts at 4:5 or 16:9 where a platform wants it. Keep subject fill ≥85% and leave that 2–3% alpha margin.</li>
          <li><strong>Export per destination.</strong> PNG where transparency is allowed; white-background JPEG where it isn&apos;t. Two folders, names preserved.</li>
          <li><strong>Spot-check 10% at full size,</strong> ideally in a real viewer, then upload.</li>
        </ol>
        <p className="text-sub leading-relaxed mb-6">
          If your pipeline also includes exact-pixel sizing — app icons, sticker platforms, AI references — the <a href="/resize-to-512x512/" className="text-accent hover:underline">512×512 batch resizer</a> covers the size-first destinations, and the <a href="/bulk-image-resizer/" className="text-accent hover:underline">general batch resizer</a> handles marketplace pixel counts. For pure bulk cutout without cropping, start at the <a href="/bulk-background-remover/" className="text-accent hover:underline">bulk background remover</a>.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Should I crop before or after removing the background?",
              a: "After — remove first, crop second. The segmentation model reads subject/background contrast from the full frame; a pre-crop that touches the subject removes edges the model needs, degrading cutout quality. And once the cutout exists, the subject's exact bounding box is known, so the crop can frame it precisely instead of guessing from the original composition.",
            },
            {
              q: "What aspect ratio should I use for marketplace product photos?",
              a: "1:1 (square) is the safe universal: Amazon expects it with ≥85% frame fill, Shopify displays product cards as squares, and a 2000×2000 master satisfies Amazon's 1600px zoom floor. Derive 4:5 portrait for Instagram feed posts and 16:9 for link cards from the same square master rather than re-processing originals.",
            },
            {
              q: "Why did my transparent PNG turn black/white in one corner after cropping?",
              a: "The crop was saved as JPEG, which has no alpha channel — the encoder flattened transparency to a fill color (black in some pipelines, white in others). Re-export as PNG for transparency, or explicitly composite onto white before saving JPEG. This is a format property, not a bug in the cutout.",
            },
            {
              q: "How do I keep 200 cropped files matched to the right products?",
              a: "Name sources by SKU before processing — BatchBG preserves filenames through cutout, crop, and ZIP. Verify completeness by file count (200 in, 200 out), and keep one folder per export format so marketplace uploads stay unmixed.",
            },
            {
              q: "Can I crop transparent PNGs without losing the soft edges?",
              a: "Yes — leave a margin of 2–3% of the frame width between the crop box and the subject's outermost pixels. The cutout's boundary is a gradient of semi-transparent pixels; a crop that touches them shears the gradient off and produces a hard edge on that side.",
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
          Related: <a href="/resize-to-512x512/" className="text-accent hover:underline">exact-size batch resizing (512×512)</a>, the <a href="/bulk-image-resizer/" className="text-accent hover:underline">batch resizer</a> for marketplace pixel counts, and <a href="/troubleshooting/" className="text-accent hover:underline">troubleshooting</a> when a chunk misbehaves.
        </p>
      </article>
    </>
  );
}
