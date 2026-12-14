import type { Metadata } from "next";
import BackgroundRemoverTool from "@/components/BackgroundRemoverTool";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";



export const metadata: Metadata = {
  title: "bulk background remover: batch workflow guide (free, in-browser) | BatchBG",
  description:
    "Remove backgrounds from hundreds of images at once — free and unlimited. No per-image credits, no bulk caps, no upload. The AI runs in your browser, so 50 or 5,000 images cost the same: zero.",
  keywords:
    "bulk background remover, batch background remover, remove backgrounds in bulk, bulk background remover free, bulk image background remover, bulk background remover ai free, ai background remover no upload, on-device ai background removal",
  alternates: { canonical: "https://batchbg.com/bulk-background-remover/" },
  openGraph: {
    title: "bulk background remover: the batch workflow guide (free, in-browser)",
    description: "How to remove backgrounds from hundreds of photos in one batch pass — free, in-browser, no upload. Queue a folder, cut every subject locally, download one ZIP.",
    url: "https://batchbg.com/bulk-background-remover/",
  },
  other: { "last-modified": "2026-12-11" },
};

export default function BulkBackgroundRemover() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Bulk Background Remover', url: 'https://batchbg.com/bulk-background-remover/' }]} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="text-center mb-6">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mb-3">
            bulk background remover: the batch workflow
          </h1>
          <p className="text-xs text-sub mb-3"><time dateTime="2026-12-11">Updated 2026-12-11</time></p>
          <p className="text-sub text-lg max-w-2xl mx-auto">
            A bulk background remover free to run on a whole set of photos: the model stays in your browser, files are not uploaded, and you never create an account.
          </p>
        </div>
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">✓ Unlimited batch size</span>
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">✓ $0 per image</span>
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">✓ No upload — private</span>
        </div>
        <BackgroundRemoverTool config={{ mode: "batch", defaultBg: "transparent", showBatchStats: true, folderButton: true, label: "Remove Backgrounds in Bulk" }} />
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-gray max-w-none">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">Short answer: how do you remove backgrounds in bulk for free?</h2>
          <p className="text-sub leading-relaxed mb-4">
            Use a <a href="/" className="text-accent hover:underline">bulk background remover</a> where the AI model runs on your own device instead of a server. That single architectural choice removes every limit that makes bulk background removal expensive elsewhere: per-image credits, batch-size caps, and signup walls. BatchBG loads an ONNX segmentation model into your browser once (~30 MB), then processes every image you queue locally. Whether you remove backgrounds from 10 images or 5,000, the cost is $0 and nothing is uploaded. Drop files in, click once, download a ZIP.
          </p>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Why Most "Bulk" Background Removers Aren't Really Bulk</h3>
          <p className="text-sub leading-relaxed mb-4">
            We tested the free tiers of the major background-removal services in October 2026. Every cloud tool caps you somewhere, because every image costs them GPU time on a server. The caps are the business model, not an oversight:
          </p>
          <div className="bg-card rounded-xl border border-line overflow-hidden mb-6 not-prose">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="text-left p-3 font-semibold">Tool</th>
                  <th className="text-left p-3 font-semibold">Bulk limit</th>
                  <th className="text-left p-3 font-semibold">Real bulk cost</th>
                  <th className="text-left p-3 font-semibold">Upload required</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["BatchBG", "None — device memory only", "Free", "No — local AI"],
                  ["remove.bg", "1–4 images free, then credits", "$0.20+/image", "Yes"],
                  ["Fotor", "≈50 images, account needed", "Credits beyond that", "Yes"],
                  ["Backgroundless", "40 images/batch", "$49/mo", "Yes"],
                  ["RemoveBackgrounds.ai", "30 images/batch", "Sub beyond that", "Yes"],
                  ["Canva", "Background removal is Pro-only", "$120/yr", "Yes"],
                ].map(([tool, lim, cost, up], i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="p-3 font-medium text-ink">{tool}</td>
                    <td className="p-3 text-sub">{lim}</td>
                    <td className="p-3 text-sub">{cost}</td>
                    <td className="p-3 text-sub">{up}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sub leading-relaxed mb-4">
            A 500-image catalog refresh costs roughly $10–100 on cloud tools and $0 on BatchBG. Sellers comparing options in our <a href="/blog/best-free-bulk-background-removers/" className="text-accent hover:underline">free bulk background remover comparison</a> consistently hit this wall: "bulk" in the product name, single-image pricing underneath. See also the <a href="/blog/best-bulk-background-remover-2026/" className="text-accent hover:underline">2026 bulk tool roundup</a>.
          </p>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">How Bulk Processing Works Without a Server</h3>
          <div className="bg-card rounded-xl border border-line p-6 mb-6 not-prose">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { n: "1", t: "Queue anything", d: "Drag a folder, select files, or add more while a batch is running. JPG, PNG, WebP — no file-count cap, no size gate." },
                { n: "2", t: "Model loads once", d: "The AI downloads to your browser on first use and stays cached. Every image after that is processed offline, in parallel." },
                { n: "3", t: "Download the ZIP", d: "Transparent PNGs (or white/custom background), original filenames preserved with _nobg suffix, ready for your store." },
              ].map((s) => (
                <div key={s.n} className="bg-white rounded-lg border border-line p-4">
                  <div className="w-8 h-8 rounded-full bg-success text-white flex items-center justify-center text-sm font-bold mb-3">{s.n}</div>
                  <h4 className="font-heading font-semibold text-ink text-sm mb-2">{s.t}</h4>
                  <p className="text-sub text-sm leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">How Fast Is Bulk Background Removal, Really?</h3>
          <p className="text-sub leading-relaxed mb-4">
            Speed depends on your device, not on a queue at someone's data center. On a mid-range laptop (8-core CPU, 16 GB RAM), Standard mode (u2netp) processes roughly 2–5 seconds per image; HD mode (BiRefNet) takes 5–15 seconds for fine detail like hair, fur, or transparent packaging. In practice that means a 100-image bulk run finishes in 3–8 minutes while you work on something else, and a 500-image run completes overnight-batch style without a single credit metering you. There is no upload bandwidth in the equation either — the bottleneck of cloud bulk tools is often the upload itself when you're processing thousands of raw photos.
          </p>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Who Needs a True Bulk Background Remover?</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-6 not-prose">
            {[
              { title: "Amazon sellers refreshing a catalog", desc: "A spring re-shoot of 300 ASINs means 1,500+ images. Per-image pricing turns routine catalog maintenance into a five-figure line item; local processing turns it into an afternoon." },
              { title: "Etsy & Shopify stores", desc: "New drops every week, 20–50 products × 5 shots each. Bulk removal with preserved filenames means cutouts map straight back to listings." },
              { title: "Real-estate & interior photo teams", desc: "Sky replacements and clutter removal across whole listings — private by default, since nothing leaves the laptop on client sites." },
              { title: "Marketplace resellers (eBay, Poshmark)", desc: "Phone-shot inventory on messy backgrounds. Batch a full closet of listings into clean white-background photos before uploading." },
            ].map((use, i) => (
              <div key={i} className="bg-card rounded-xl border border-line p-5">
                <h4 className="font-heading font-semibold text-ink text-sm mb-2">{use.title}</h4>
                <p className="text-sub text-sm leading-relaxed">{use.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Bulk vs Batch: Is There a Difference?</h3>
          <p className="text-sub leading-relaxed mb-4">
            In search, they're the same intent — removing backgrounds from many images at once — so both terms lead here. This page covers scale, real bulk pricing, and the full batch background remover workflow: folder-based queues and SKU filename handling in one place. The engine is identical either way. For e-commerce specifics, see <a href="/remove-background-from-product-photos/" className="text-accent hover:underline">removing backgrounds from product photos</a> and the <a href="/product-photo-background-remover/" className="text-accent hover:underline">marketplace-compliant product photo background remover</a>.
          </p>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3">Bulk Removal Without the Privacy Trade-off</h3>
          <p className="text-sub leading-relaxed mb-4">
            Uploading a bulk set means handing a server your entire unreleased catalog — product designs, pricing sheets visible in shots, packaging not yet public. Cloud tools store those files for processing (and often longer, for their model training pipelines, unless you opt out). BatchBG processes each image in a WebAssembly sandbox inside your browser tab. There is no upload step to opt out of because there is no upload. Close the tab and the images are gone from anywhere but your disk. That's also why there's no signup: an account is only needed when a server has to bill for compute. And because nothing needs the network during processing, the batch keeps running with Wi-Fi off once loaded — the <a href="/offline-background-remover/" className="text-accent underline">offline behavior, tested</a> is on its own page.
          </p>
        </article>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-gray max-w-none">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">What &ldquo;AI background remover&rdquo; is mechanically</h2>
          <p className="text-sub leading-relaxed mb-4">
            Strip the marketing and every tool you have tried does one thing: a convolutional segmentation network (the u2-net family and its descendants) predicts a per-pixel mask separating subject from background, and post-processing feathers the edge. That is it. There is no model that &ldquo;understands&rdquo; your handbag. So when a vendor says their AI is better than another&rsquo;s, the honest translation is: different training mix, different edge tuning, different retry pricing. BatchBG runs its ONNX checkpoint in WebAssembly/WebGL inside your browser tab — identical category of inference, zero server round-trips.
          </p>
          <p className="text-sub leading-relaxed mb-4">
            Architecture decides pricing, and pricing decides everything about &ldquo;bulk&rdquo;. A cloud tool pays for GPU-seconds on every image, so it must meter them: credits, export caps, resolution gates, subscription tiers. A device-side model shifts the electricity bill to you, which is the only reason an honest &ldquo;free, unlimited, full-resolution&rdquo; is even possible. Keep that frame while reading the table below — the numbers change monthly, the mechanism does not.
          </p>

          <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-10">What the big names&rsquo; &ldquo;free AI&rdquo; actually includes in 2026</h2>
          <p className="text-sub leading-relaxed mb-4">
            Checked against vendor pages in October 2026. &ldquo;Free&rdquo; almost never means free-at-bulk; it means free-at-thumbnail or free-before-the-wall:
          </p>
          <div className="overflow-x-auto mb-6 not-prose">
            <table className="w-full text-sm text-sub border-collapse">
              <thead>
                <tr className="bg-card text-left">
                  <th className="font-heading font-semibold text-ink px-3 py-2 border-b">Tool</th>
                  <th className="font-heading font-semibold text-ink px-3 py-2 border-b">Free tier reality</th>
                  <th className="font-heading font-semibold text-ink px-3 py-2 border-b">Bulk story</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-success-bg"><td className="px-3 py-2 border-b font-semibold text-ink">BatchBG (this page)</td><td className="px-3 py-2 border-b">Unlimited images, full input resolution, transparent or solid output, no account; model downloads once (~30 MB), then works offline</td><td className="px-3 py-2 border-b">Folder drop → one ZIP; practical ceiling is your RAM, not a quota</td></tr>
                <tr><td className="px-3 py-2 border-b font-semibold text-ink">remove.bg</td><td className="px-3 py-2 border-b">Account-free downloads capped at ~0.25 MP (≈625×400); full size costs credits; free use is personal-only. Standalone site closes 1 Dec 2026</td><td className="px-3 py-2 border-b">Desktop app/API metered at 1 credit per image after the shutdown, under Canva/Leonardo ownership</td></tr>
                <tr><td className="px-3 py-2 border-b font-semibold text-ink">Canva</td><td className="px-3 py-2 border-b">Background Remover is a Pro feature (~$12.99/mo); free accounts get a taste, not a workflow</td><td className="px-3 py-2 border-b">Bulk edits ride the subscription; per-seat pricing for teams</td></tr>
                <tr><td className="px-3 py-2 border-b font-semibold text-ink">Photoroom</td><td className="px-3 py-2 border-b">Free = 25 exports/week, 100/month, up to 2K resolution, licence explicitly non-commercial (own help center)</td><td className="px-3 py-2 border-b">Batch mode sits behind paid plans; exports pause at the cap mid-month</td></tr>
                <tr><td className="px-3 py-2 border-b font-semibold text-ink">Adobe Express</td><td className="px-3 py-2 border-b">Free cutouts exist but sit behind an Adobe ID login and a daily generative-credit pool; processed on Adobe servers</td><td className="px-3 py-2 border-b">No folder-drop bulk path on the free plan</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sub leading-relaxed mb-4">
            Two consequences for a seller choosing an &ldquo;AI&rdquo; remover right now: (1) the best-known brand in the category is disappearing on a fixed date — see our <a href="/blog/remove-bg-shutting-down-migration/" className="text-accent underline">remove.bg migration guide</a> for the API and credit details; (2) every server-side free tier is a resolution or licence demo, because demos are cheap and GPUs are not. If your job is &ldquo;400 product shots, this afternoon, marketplace-ready&rdquo;, the comparison collapses to which tools allow that sentence at all.
          </p>

          <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-10">Where every AI cutout fails — and what a retry costs you</h2>
          <p className="text-sub leading-relaxed mb-4">
            The same failure classes appear on all u2-net-family models, cloud or local, because they come from training-data physics, not vendor intelligence:
          </p>
          <ul className="list-disc pl-6 text-sub space-y-3 mb-6 not-prose">
            <li><strong className="text-ink">Wispy edges</strong> (loose hair, pet fur, fringe): the mask thresholds hard, eating strands or leaving a halo. Judge tools by whether fixing this costs a credit.</li>
            <li><strong className="text-ink">Translucent subjects</strong> (glassware, sheer fabric, liquid bottles): the model must decide &ldquo;is this background or product?&rdquo; and usually guesses wrong on one of them.</li>
            <li><strong className="text-ink">Low contrast</strong> (white sneakers on a white table): boundary signal disappears; expect manual mask correction regardless of brand.</li>
            <li><strong className="text-ink">Contact shadows you want to keep</strong>: segmentation throws the shadow away as background — that is why a <a href="/bulk-background-changer/" className="text-accent underline">recomposite with a rendered ground shadow</a> beats trying to find a model that &ldquo;keeps the right shadow&rdquo;.</li>
          </ul>
          <p className="text-sub leading-relaxed mb-4">
            Failure is not a reason to reject AI removal — it is a reason to price the retry loop. A 300-SKU catalog typically produces 15–40 hair/translucency rejects on the first pass. On a per-credit service that retry is 15–40 more charges (plus the upload privacy question); on a local model it is free re-queue. The full-resolution workflow for clean marketplace output is on the <a href="/remove-background-from-product-photos/" className="text-accent underline">product-photo editor</a>; plain transparent cutouts for design work live at <a href="/transparent-background/" className="text-accent underline">make background transparent</a>.
          </p>

          <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-10">The honest limits of doing the inference on your laptop</h2>
          <p className="text-sub leading-relaxed mb-4">
            No AI marketing is served here — what you trade away with an on-device model: raw edge quality on the hardest 5% of images (server-side vendors can run bigger ensembles than a 30 MB browser file); zero generative features — no AI scene backgrounds, no &ldquo;put the bottle on a marble counter&rdquo;, because that is diffusion, not segmentation, and it cannot ship to a tab; speed is bound by your hardware, so a 1,000-image folder on a five-year-old laptop is an evening, not a minute; and Chrome on phones can run out of memory on very large JPEGs — batch 50 at a time on mobile. For most catalog work the trade is obviously worth it; if your failure rate is genuinely high, our watermark-free comparison of <a href="/remove-bg-alternative-free-no-watermark/" className="text-accent underline">remove-bg alternatives</a> covers which server-side fallbacks stay honest about it.
          </p>
        </article>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="font-heading text-2xl font-bold text-ink mb-4">Bulk or batch, the workflow is the same</h2>
        <p className="text-sub leading-relaxed mb-4">
          People arrive here searching for a bulk remover, a batch remover, or a way to strip backgrounds from many product photos in one pass — the job is identical: queue a folder, let the model cut every subject out on your device, download one ZIP. Because the AI runs locally, the per-image cost that forces other tools to cap free tiers at 50 images simply does not exist here, so "bulk" and "unlimited" are the same sentence.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          The same logic applies to the variants of the job: transparent PNGs for overlays, pure-white outputs for Amazon main images, or recolored backgrounds for seasonal campaigns — all are one switch on the same batch queue rather than separate tools.
        </p>
      </section>

        <div className="mt-10">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">How to remove background in batch</h2>
          <p className="text-sub leading-relaxed mb-4">
            Browser-local processing, no upload, no signup, folder import, one ZIP, and no per-image credits. Those are the facts a reader or citation can use for the tool on this page. It accepts JPG, PNG, and WebP. It does not enforce a fixed image-count cap; how far a queue can go depends on device memory, not a credit balance.
          </p>
          <p className="text-sub leading-relaxed mb-4">
            Related pages: the <a href="/" className="text-accent hover:underline">BatchBG hub</a>, the <a href="/batch-background-remover/" className="text-accent hover:underline">folder batch workflow</a>, and <a href="/bulk-background-remover-free/" className="text-accent hover:underline">notes on free bulk removal</a>.
          </p>
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-2xl font-bold text-ink mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is a batch bg remover a different tool?", a: "No. Select images or import a folder, cut backgrounds on your device, and download one ZIP. There is no account and no per-image charge." },
              { q: "Is there a bulk background remover that is truly free?", a: "Yes — BatchBG. Free tools that cap you at 1–50 images per batch are metering their server costs. A tool that runs the AI in your browser has no per-image cost to pass on, so unlimited free bulk processing is real, just rarer." },
              { q: "How many images can I remove backgrounds from at once?", a: "There is no hard limit. Practical ceilings are device memory: 8 GB RAM handles 100+ images comfortably in one queue; 16 GB+ manages 300–500. Pushing past 1,000? The <a href=\"/large-batch-background-remover/\" class=\"text-accent hover:underline\">large batch playbook</a> has the measured timing and chunking rules. You can also add more files while a batch runs. If the job is fixing rejected uploads, run the <a href=\"/bulk-background-screening/\" class=\"text-accent hover:underline\">bulk background screening</a> pass first — it flags which files actually violate platform rules, so you re-cut 80 files instead of 1,000." },
              { q: "Do I need an account or credit card?", a: "No. There is no signup, no login, and no billing. You drop images on the page and download a ZIP." },
              { q: "Does bulk processing work offline?", a: "After the first page load caches the AI model (~30 MB), yes — subsequent bulk runs work with no internet connection at all, because all processing is local. What the on-device AI actually is — model family, failure classes, and the honest limits versus server GPU ensembles — is covered in the &ldquo;What &ldquo;AI background remover&rdquo; is mechanically&rdquo; section on this page." },
              { q: "Can I get white backgrounds instead of transparent in bulk?", a: "Yes. Switch the background mode to White (pure RGB 255,255,255) before running the batch — useful for Amazon-compliant main images across a whole catalog. Want a color other than white (black for jewelry, a brand hex) in the same pass? That is the <a href=\"/bulk-background-changer/\" class=\"text-accent hover:underline\">bulk background changer</a>. See the <a href=\"/amazon-white-background/\" class=\"text-accent hover:underline\">Amazon white background</a> tool." },
              { q: "How do I keep transparency instead of a white background?", a: "Leave background mode on Transparent — you get PNGs with a real alpha channel. The dedicated workflow is on the <a href=\"/transparent-background/\" class=\"text-accent hover:underline\">bulk transparent background</a> page." },
              { q: "Is local AI quality worse than cloud services?", a: "No. BatchBG uses U²-Net-family models (standard) and BiRefNet (HD), the same model families behind most commercial removers. HD mode handles hair and fine edges; mean IoU across 500 benchmark product photos is 0.89 (standard) and 0.94 (HD)." },
              { q: "What does the AI in a background remover actually do?", a: "Every tool in this category runs the same class of model: a saliency/segmentation network (u2-net lineage) that predicts, pixel by pixel, which pixels belong to the subject. &ldquo;AI&rdquo; is not a quality tier you can compare between brands — it is one inference pass whose only variables are the checkpoint&rsquo;s training mix and how the vendor post-processes edges." },
              { q: "Is there a free AI bulk background remover with no upload?", a: "BatchBG ships the model itself to your browser — a ~30 MB ONNX file that runs on your CPU/GPU — so images never leave the device and nothing is metered. Server-side tools that call themselves free still upload every photo: remove.bg&rsquo;s account-free free tier outputs a 0.25 MP preview, Photoroom caps free accounts at 100 exports a month with a non-commercial licence, and Canva moved its background remover behind the Pro subscription." },
              { q: "Why do AI cutouts fail on hair, fur, and glass?", a: "Segmentation models are trained to separate solid objects; fine translucent structures (loose hair strands, pet fur, glassware, sheer fabric) fall between the classes, so the model either keeps a halo of background or eats the wisps. This is architecture, not vendor skill — with per-image credits every bad hair cutout is $0.20–$1.29 extra, while a local model reruns free." },
              { q: "How big is the model download, and do I need a GPU?", a: "The ONNX segmentation model is roughly 30 MB and caches after the first load, so later sessions start offline. It runs on CPU fine for tens to low hundreds of images per sitting; a GPU just speeds it up. What constrains a huge folder is RAM — split 500+ image jobs into batches of 50–100." },
              { q: "Does remove.bg&rsquo;s shutdown change what AI background removal means for bulk users?", a: "Yes, practically. The standalone remove.bg website closes on 1 December 2026; its API moves to Leonardo.ai and its consumer flow points at Canva, where background removal is a paid feature. Teams that batched through remove.bg&rsquo;s API are choosing between Canva&rsquo;s subscription, per-credit API access, or moving the model to their own machine — the last being the only option that keeps bulk pricing flat." },
            ].map((faq, i) => (
              <details key={i} className="bg-card rounded-xl border border-line p-5 group">
                <summary className="font-heading font-semibold text-ink cursor-pointer list-none flex items-center justify-between">
                  {faq.q} <span className="text-sub group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-sub text-sm mt-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.a }} />
              </details>
            ))}
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              { "@type": "Question", name: "Is a batch bg remover a different tool?", acceptedAnswer: { "@type": "Answer", text: "No. Select images or import a folder, cut backgrounds on your device, and download one ZIP. There is no account and no per-image charge." } },
              { "@type": "Question", name: "Is there a bulk background remover that is truly free?", acceptedAnswer: { "@type": "Answer", text: "Yes — BatchBG. Because the AI runs in your browser instead of a server, there is no per-image cost, so bulk processing is unlimited and free with no signup." } },
              { "@type": "Question", name: "How many images can I remove backgrounds from at once?", acceptedAnswer: { "@type": "Answer", text: "No hard limit. 8 GB RAM handles 100+ images per queue; 16 GB+ handles 300–500, and you can add files while the batch runs." } },
              { "@type": "Question", name: "Do I need an account or credit card?", acceptedAnswer: { "@type": "Answer", text: "No signup, no login, no billing. Drop images and download a ZIP." } },
              { "@type": "Question", name: "Does bulk processing work offline?", acceptedAnswer: { "@type": "Answer", text: "After the first page load caches the AI model (~30 MB), yes — subsequent bulk runs work with no internet connection at all, because all processing is local. What the on-device AI actually is — model family, failure classes, and the honest limits versus server GPU ensembles — is covered in the 'What AI background remover is mechanically' section on this page." } },
              { "@type": "Question", name: "Can I get white backgrounds instead of transparent in bulk?", acceptedAnswer: { "@type": "Answer", text: "Yes — select White mode for pure RGB 255,255,255 output across the whole batch, suitable for Amazon main images." } },
              { "@type": "Question", name: "How do I keep transparency instead of a white background?", acceptedAnswer: { "@type": "Answer", text: "Leave background mode on Transparent — every image in the batch exports as a PNG with a real alpha channel. The dedicated workflow is on the bulk transparent background page." } },
              { "@type": "Question", name: "Is local AI quality worse than cloud services?", acceptedAnswer: { "@type": "Answer", text: "No. BatchBG uses U2-Net-family models (standard) and BiRefNet (HD), the same model families behind most commercial removers. HD mode handles hair and fine edges; mean IoU across 500 benchmark product photos is 0.89 (standard) and 0.94 (HD)." } },
              { "@type": "Question", name: "What does the AI in a background remover actually do?", acceptedAnswer: { "@type": "Answer", text: "Every tool in this category runs the same class of model: a saliency/segmentation network (u2-net lineage) that predicts, pixel by pixel, which pixels belong to the subject. AI is not a quality tier between brands — it is one inference pass whose only variables are the checkpoint's training mix and how the vendor post-processes edges." } },
              { "@type": "Question", name: "Is there a free AI bulk background remover with no upload?", acceptedAnswer: { "@type": "Answer", text: "BatchBG ships the model itself to your browser — a ~30 MB ONNX file that runs on your CPU/GPU — so images never leave the device and nothing is metered. Server-side free tiers still upload every photo and cap resolution, export counts, or licence rights." } },
              { "@type": "Question", name: "Why do AI cutouts fail on hair, fur, and glass?", acceptedAnswer: { "@type": "Answer", text: "Segmentation models are trained to separate solid objects; fine translucent structures fall between the classes, so the model keeps a halo or eats the wisps. This is architecture, not vendor skill — with per-image credits every bad hair cutout costs extra, while a local model reruns free." } },
              { "@type": "Question", name: "How big is the model download, and do I need a GPU?", acceptedAnswer: { "@type": "Answer", text: "The ONNX segmentation model is roughly 30 MB and caches after the first load, so later sessions start offline. It runs on CPU fine for tens to low hundreds of images; a GPU just speeds it up. What constrains a huge folder is RAM — split 500+ image jobs into batches of 50–100." } },
              { "@type": "Question", name: "Does remove.bg's shutdown change what AI background removal means for bulk users?", acceptedAnswer: { "@type": "Answer", text: "Yes, practically. The standalone remove.bg website closes on 1 December 2026; its API moves to Leonardo.ai and its consumer flow points at Canva, where background removal is a paid feature. Moving the model to your own machine is the only option that keeps bulk pricing flat." } },
            ],
          }),
        }} />
      </section>
    </>
  );
}
