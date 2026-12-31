import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "How We Test — BatchBG's Model, Browser Matrix & Review Process",
  description:
    "How BatchBG tests batch background removal: the 42MB Silueta model's local sharded loading and cache behavior, the desktop and mobile browser compatibility matrix, honest accuracy limits (hair, glass, transparent objects), and our content verification and update process.",
  keywords:
    "how we test background removal, silueta model, onnx webassembly browser test, background removal accuracy limits, browser compatibility background remover",
  alternates: { canonical: "https://batchbg.com/how-we-test/" },
  openGraph: {
    title: "How We Test — Model, Browser Matrix & Review Process",
    description:
      "The 42MB Silueta model, how it loads and caches locally, which browsers we verify against, where the model honestly fails, and how every page on this site gets checked before publication.",
    url: "https://batchbg.com/how-we-test/",
    siteName: "BatchBG",
    type: "article",
  },
};

export default function HowWeTest() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "How We Test", url: "https://batchbg.com/how-we-test/" }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading font-bold text-3xl text-ink mb-6">How We Test BatchBG</h1>

        <p className="text-sub leading-relaxed mb-4">
          BatchBG is a client-side tool: every cutout runs in your browser on a locally loaded segmentation model. That architecture changes what "tested" means. There is no server whose uptime we can point to, no benchmark API whose numbers we can quote — the tool's quality is whatever your own hardware, browser, and network produce. So our testing process is built around that reality: we verify the model pipeline itself, we verify browsers on real machines, we publish the model's known failure modes instead of hiding them, and we re-check every claim on this site against primary sources before it goes live.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">The Model: Silueta, 42MB, Loaded Locally</h2>
        <p className="text-sub leading-relaxed mb-4">
          BatchBG runs a U²-Net-family segmentation model in its <em>silueta</em> configuration, exported to ONNX and executed by onnxruntime-web through the WebAssembly backend. The compiled model weights total roughly 42MB. We chose this trade-off deliberately: a larger model means noticeably cleaner edges and better subject recall than the smaller u2netp variant, at the cost of a one-time download and roughly 1.5 seconds of inference per image on a typical laptop. Pure inference speed still beats cloud tools once upload queues are counted — a nine-image batch finishes in about fifteen seconds locally, while server-based tools spend twenty to forty seconds just receiving the files.
        </p>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">Sharded loading, in plain terms</h3>
        <p className="text-sub leading-relaxed mb-4">
          A single 42MB file is a fragile thing: it exceeds the per-file size limit of some static CDNs, and a network hiccup at 40MB forces the whole download to restart. So we split the model into four shards of roughly 11MB each (part00 through part03). Your browser fetches all four in parallel, shows a live progress counter ("Loading model… N/42 MB") so you always know the download is moving, and reassembles them before first inference. If the primary source stalls, two mirror sources start after staggered delays and the first complete result wins — the losers are cancelled, so you never download anything twice.
        </p>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">Caching: second visit should feel instant</h3>
        <p className="text-sub leading-relaxed mb-4">
          After a successful load, all four shards are stored in the browser's Cache API (cache name <code>batchbg-models-v2</code>). On your next visit the model loads from that cache in a second or two — no re-download, no progress bar. Two consequences worth knowing: first, if you open the site in a private window or a different browser, the cache is empty and the full 42MB downloads again; that is expected behavior, not a regression. Second, if we ever change the model file, we bump the cache version, which invalidates every visitor's cache and triggers one fresh download — we treat that as a user-facing cost and only do it when the quality gain justifies it.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Browser Compatibility Matrix</h2>
        <p className="text-sub leading-relaxed mb-4">
          The tool requires three browser capabilities: WebAssembly (universal in any browser from roughly 2017 onward), the Web Workers API for background inference, and the Cache API for model caching. Everything below is verified on real machines before each release — not derived from caniuse tables:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-line">
            <thead>
              <tr className="bg-[#F4EFE7] text-left">
                <th className="p-3 border-b border-line">Browser</th>
                <th className="p-3 border-b border-line">Status</th>
                <th className="p-3 border-b border-line">Notes from our testing</th>
              </tr>
            </thead>
            <tbody className="text-sub">
              <tr><td className="p-3 border-b border-line">Chrome / Edge (desktop, current − 2 versions)</td><td className="p-3 border-b border-line text-green font-semibold">Fully tested</td><td className="p-3 border-b border-line">Primary development target. Multi-worker inference and Cache API both verified.</td></tr>
              <tr><td className="p-3 border-b border-line">Firefox (desktop, current − 2 versions)</td><td className="p-3 border-b border-line text-green font-semibold">Fully tested</td><td className="p-3 border-b border-line">Verified on Windows and Linux. Slightly slower WASM inference than Chrome on the same hardware.</td></tr>
              <tr><td className="p-3 border-b border-line">Safari (macOS, current − 1 version)</td><td className="p-3 border-b border-line text-green font-semibold">Tested</td><td className="p-3 border-b border-line">WebAssembly SIMD shipped in Safari 16.4; earlier versions fall back to a slower scalar path. Large batches need smaller chunk sizes (see <a href="/troubleshooting/" className="text-accent hover:underline">troubleshooting</a>).</td></tr>
              <tr><td className="p-3 border-b border-line">Chrome / Safari (Android &amp; iOS)</td><td className="p-3 border-b border-line text-[#C08A2D] font-semibold">Works, with limits</td><td className="p-3 border-b border-line">Mobile memory limits mean batches above ~8–10 images at high resolution can hit tab memory caps. Keep batches small on phones.</td></tr>
              <tr><td className="p-3 border-b border-line">IE / legacy browsers without WASM</td><td className="p-3 border-b border-line text-red font-semibold">Not supported</td><td className="p-3 border-b border-line">No WebAssembly means no local inference — there is no fallback, by design: we will not upload your images to make up for an old browser.</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">What the Model Cannot Do — Verified Failure Modes</h2>
        <p className="text-sub leading-relaxed mb-4">
          Every background remover markets its wins. We think the more useful disclosure is where the model <em>reliably fails</em>, because these are limits of the model architecture itself, not bugs we can patch:
        </p>
        <ul className="list-disc pl-6 space-y-3 text-sub leading-relaxed mb-6">
          <li><strong>Complex hair and fur.</strong> Wispy strands against a detailed background produce either halo fringing (background pixels bleeding into the cutout) or over-cleaning (strands removed entirely). Solid-color backgrounds give far better hair results than busy ones.</li>
          <li><strong>Glass and transparent objects.</strong> A wine glass, a transparent bottle, sunglasses lenses — the model must decide which pixels are "object" when the background is visibly part of the object. Results range from acceptable to unusable, depending on how much contrast exists between glass edges and background.</li>
          <li><strong>Low-contrast, same-color subjects.</strong> A white shirt on a white wall can be partially or wholly missed — segmentation depends on luminance and color boundaries. If subject and background are near-identical in tone, no local model will save you; shoot against a contrasting backdrop.</li>
          <li><strong>Dark subjects on saturated backgrounds.</strong> In our testing, a very dark subject on a highly saturated backdrop (for example, black headphones on vivid yellow) can fail to recall the subject at all. Pale or neutral backgrounds work far better for dark subjects.</li>
        </ul>
        <p className="text-sub leading-relaxed mb-6">
          When a cutout disappoints, the fastest fix is almost always a better source photo, not a different tool: contrasting background, even lighting, sharp focus. Our <a href="/troubleshooting/" className="text-accent hover:underline">troubleshooting guide</a> walks through per-problem fixes, including the batch-size limits that prevent tab memory crashes.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Content Verification &amp; Update Process</h2>
        <p className="text-sub leading-relaxed mb-4">
          BatchBG is independently built and maintained by Lumi (GitHub: ti-kiu). Our editorial standards are simple and strict:
        </p>
        <ul className="list-disc pl-6 space-y-3 text-sub leading-relaxed mb-6">
          <li><strong>Primary sources only.</strong> Every marketplace specification on this site — Amazon, Etsy, Shopify, Walmart, eBay image requirements — is checked against that platform's own seller documentation before publication, not against third-party blog summaries.</li>
          <li><strong>No invented benchmarks.</strong> We do not publish accuracy percentages, speed comparisons, or "97% satisfaction" figures that we cannot reproduce ourselves. Where we cite timing (for example, nine images in roughly fifteen seconds), it comes from our own documented test runs on named hardware, and we say so.</li>
          <li><strong>Real-browser testing before release.</strong> Every tool change is exercised in Chrome, Firefox, and Safari desktop builds before deployment, including the model load path from a cold cache.</li>
          <li><strong>Scheduled reviews.</strong> Pages are re-checked whenever a marketplace changes its published image rules or when our model pipeline changes — and marketplace rules change more often than you would expect.</li>
        </ul>
        <p className="text-sub leading-relaxed mb-6">
          Found something wrong? That is exactly what the <a href="/contact/" className="text-accent hover:underline">contact page</a> is for — tell us the page, the claim, and (if it is a tool issue) your browser and batch size. Corrections ship fast.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Why does the model download again in a private window?",
              a: "Private/incognito windows get a fresh, isolated cache that is wiped when the window closes, so the 42MB model cannot persist there. In a normal window the model loads from the Cache API in a second or two after your first visit. If it re-downloads in a normal window, check that you are not running a browser extension or setting that clears site data on exit.",
            },
            {
              q: "Is 42MB a big download for a web tool?",
              a: "It is a deliberate trade-off, not an accident. The smaller u2netp model is about 4.5MB but produces measurably worse edges and misses more subjects. We picked the larger silueta model because cutout quality is the entire product; the download happens once per browser and is cached thereafter. The four-way sharded download with progress display and mirror fallback exists precisely to make that one-time cost as painless as possible.",
            },
            {
              q: "Does the model improve over time?",
              a: "Yes, but conservatively. We can swap in a better-exported model at any time — that is the advantage of owning the pipeline — but each swap invalidates every visitor's cached copy and forces a fresh 42MB download, so we only ship model changes when testing shows a real quality gain, not for cosmetic version bumps.",
            },
            {
              q: "How do you test batch performance without a lab?",
              a: "Named hardware and honest numbers: our standard reference run is nine mixed JPEGs (~2000–4000px) on a mid-range laptop in Chrome, which completes in roughly fifteen seconds including mask processing. We publish the batch-size guidance (chunks of 8–15 images on desktop, fewer on mobile) derived from these runs and from the memory math in the troubleshooting page — the mask store caps per-image masks at 2048px longest side specifically so a hundred-image batch cannot exhaust a tab's memory.",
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
          Related: the <a href="/troubleshooting/" className="text-accent hover:underline">troubleshooting guide</a> covers every known failure and its fix, and <a href="/about/" className="text-accent hover:underline">about BatchBG</a> explains who builds and maintains the site.
        </p>
      </article>
    </>
  );
}
