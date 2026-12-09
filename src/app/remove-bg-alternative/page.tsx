import type { Metadata } from "next";
import BackgroundRemoverTool from "@/components/BackgroundRemoverTool";
import CompareSlider from "@/components/CompareSlider";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "remove.bg Alternative — Free, Unlimited, No Shutdown | BatchBG",
  description:
    "remove.bg shut down December 1, 2026. BatchBG is the free alternative: unlimited background removal, 100% local, no per-image charges, no credits.",
  keywords:
    "remove.bg alternative, remove bg alternative, free alternative to remove.bg, remove.bg shut down, remove bg bulk free, remove background bulk free",
  alternates: { canonical: "https://batchbg.com/remove-bg-alternative/" },
  openGraph: {
    title: "remove.bg Alternative — Free, Unlimited, No Shutdown",
    description: "remove.bg shut down December 1, 2026. Switch to BatchBG: free, unlimited, local.",
    url: "https://batchbg.com/remove-bg-alternative/",
  },
};

export default function RemoveBgAlternative() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'remove.bg Alternative', url: 'https://batchbg.com/remove-bg-alternative/' }]} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="text-center mb-6">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ink mb-3">
            remove.bg Alternative
          </h1>
          <p className="text-sub text-lg max-w-2xl mx-auto">
            remove.bg closed its standalone service. BatchBG is the free, unlimited alternative — no credits, no per-image charges, no shutdown date.
          </p>
        </div>
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">✅ Free Forever</span>
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">♾ No Image Limit</span>
          <span className="inline-flex items-center gap-1.5 text-sm bg-success-bg text-success px-3 py-1.5 rounded-full font-medium">🔒 100% Local</span>
        </div>
        <div className="max-w-lg mx-auto mb-6">
          <CompareSlider beforeSrc="/demo/portrait-before.jpg" afterSrc="/demo/portrait-after.jpg" />
        </div>
        <BackgroundRemoverTool config={{ mode: "quick", defaultBg: "transparent" }} />
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-gray max-w-none">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">remove.bg Shut Down — What You Need to Know</h2>
          <p className="text-sub leading-relaxed mb-4">
            On December 1, 2026 at 9:00 CET, remove.bg shut down its standalone website, which now redirects to Canva. The service — which by widely cited industry estimates processed around 10 million images per month — moved into Canva&apos;s ecosystem. Any unused Pay-As-You-Go credits expired on that date. The API documentation redirects to Leonardo.ai, which uses a different request format and credit-based pricing model. As of December 5, 2026, api.remove.bg still returns HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it.
          </p>
          <p className="text-sub leading-relaxed mb-4">
            remove.bg&apos;s own FAQ states it directly: &ldquo;The standalone website will no longer be available from 1 December 2026 at 9:00am CET.&rdquo; Feature work moves into Canva (Pro plan only), and the public API is handed to Leonardo.ai — meaning the pricing model and request format you integrated against will not survive the migration either way.
          </p>

          <div className="bg-accent/5 border border-accent/30 rounded-xl p-5 mb-6 not-prose">
            <ul className="text-sm text-sub space-y-2">
              <li><span className="font-semibold text-ink">Nov 13:</span> remove.bg still processes images normally. Credits still work. If you have a backlog, this is the week to burn it down — queues and support response degrade in the final days before a shutdown.</li>
              <li><span className="font-semibold text-ink">Deadline math:</span> credits expired with no refund on Dec 1. A 1,000-image backlog at Pay-As-You-Go rates was roughly $70–200 of credit value set to vanish at 9:00 CET.</li>
              <li><span className="font-semibold text-ink">API users:</span> Leonardo.ai endpoints do not accept remove.bg&apos;s request format. The time to budget a code change was before Dec 2 — the local route below needs no API at all.</li>
              <li><span className="font-semibold text-ink">After Dec 1:</span> this page stays as the reference for what shut down, what replaced it, and what the free local option covers.</li>
            </ul>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">What Happens to Your remove.bg Account?</h3>
          <ul className="text-sub text-sm space-y-2 mb-4">
            <li><span className="font-semibold text-ink">Unused credits:</span> Expired December 1, 2026. No refunds.</li>
            <li><span className="font-semibold text-ink">API integrations:</span> Stopped responding on December 1, 2026. The standalone website now redirects to Canva, and the API documentation redirects to Leonardo.Ai. As of December 5, 2026, api.remove.bg still returns HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it.</li>
            <li><span className="font-semibold text-ink">Desktop/mobile apps:</span> Were scheduled to be discontinued and removed from app stores on December 1, 2026.</li>
            <li><span className="font-semibold text-ink">Photoshop plugin:</span> Was scheduled to be discontinued the same day. Adobe is directing users to its own Firefly-based removal tool.</li>
            <li><span className="font-semibold text-ink">Background removal feature:</span> Continues inside Canva (requires Canva Pro at $14.99/month). No batch processing. No API.</li>
          </ul>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Step-by-Step: Migrate from remove.bg to BatchBG</h3>
          <div className="bg-card rounded-xl border border-line p-6 mb-6 not-prose">
            <ol className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                <div>
                  <p className="font-semibold text-ink">Use your remaining remove.bg credits</p>
                  <p className="text-sub mt-1">The step that had to happen by the December 1 deadline was to log into remove.bg and process any queued images. Credits did not transfer and were non-refundable.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                <div>
                  <p className="font-semibold text-ink">Export your processing history</p>
                  <p className="text-sub mt-1">The step before shutdown was to download any images stored on remove.bg&apos;s servers. remove.bg said they would be deleted after shutdown with no recovery option.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                <div>
                  <p className="font-semibold text-ink">Test BatchBG with a sample batch</p>
                  <p className="text-sub mt-1">Open batchbg.com, drop 10–20 representative product photos, and compare output quality. No signup needed — instant access.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                <div>
                  <p className="font-semibold text-ink">Update your workflow</p>
                  <p className="text-sub mt-1">Replace your remove.bg bookmark with BatchBG. For API users, see the migration guide below. Cancel your remove.bg subscription to avoid auto-renewal charges.</p>
                </div>
              </li>
            </ol>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3">Cost Comparison</h3>
          <div className="space-y-3 mb-6 not-prose">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-ink">remove.bg</span>
                <span className="text-sm font-mono text-sub">$21–60/month</span>
              </div>
              <div className="w-full h-8 rounded-lg bg-red flex items-center px-4">
                <span className="text-white text-xs font-semibold">300 images/mo × $0.07–$0.20 each</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-ink">BatchBG</span>
                <span className="text-sm font-mono text-sub">$0 — forever</span>
              </div>
              <div className="w-24 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-white text-xs font-semibold">Free</span>
              </div>
            </div>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3">BatchBG vs remove.bg: Feature Comparison</h3>
          <div className="bg-card rounded-xl border border-line overflow-hidden mb-6 not-prose">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="text-left p-3 font-semibold">Feature</th>
                  <th className="text-left p-3 font-semibold">remove.bg</th>
                  <th className="text-left p-3 font-semibold">BatchBG</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Price", "$0.07–$0.20/image", "Free, unlimited"],
                  ["Batch limit", "1,000 images", "No limit"],
                  ["Upload required", "Yes (server-side)", "No (100% local)"],
                  ["Privacy", "Images sent to servers", "Never leaves your device"],
                  ["Signup required", "Yes", "No"],
                  ["API access", "Paid (HTTP 403 as of Dec 5)", "Not yet (in planning)"],
                  ["Watermark", "On free tier", "Never"],
                  ["Resolution limit", "Full on paid plans", "Full resolution, always free"],
                  ["Processing speed", "1–3 sec (server)", "2–15 sec (device-dependent)"],
                  ["Offline use", "No", "Yes (after first load)"],
                  ["Shutdown risk", "Shut down Dec 1, 2026", "None — runs in your browser"],
                ].map(([feat, rbg, bbg], i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="p-3 font-medium text-ink">{feat}</td>
                    <td className="p-3 text-sub">{rbg}</td>
                    <td className="p-3 text-ink font-medium">{bbg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Other remove.bg Alternatives</h3>
          <p className="text-sub leading-relaxed mb-4">
            BatchBG is not the only option. Here is how the alternatives stack up for sellers and developers who need reliable, ongoing service:
          </p>
          <div className="space-y-3 mb-6 not-prose">
            {[
              { name: "Canva BG Remover", price: "Canva Pro ($14.99/mo)", verdict: "Built into Canva editor. No batch processing, no API. Only makes sense if you already pay for Canva." },
              { name: "Leonardo.ai", price: "Credits-based", verdict: "remove.bg&apos;s official API successor. Different request format — not a drop-in replacement. Requires code changes." },
              { name: "PhotoRoom", price: "$9.99–$23.99/mo", verdict: "Good mobile app. Batch processing limited to 50 images. API available on enterprise plans only." },
              { name: "Removal.AI", price: "$0.07–$0.15/image", verdict: "Similar pricing to remove.bg. 50 free images, then pay-per-image. No guarantee against future shutdowns." },
              { name: "Backgroundless.io", price: "$49 one-time", verdict: "Local processing like BatchBG. Batch limit of 40 images. One-time purchase — no subscription risk." },
            ].map((alt, i) => (
              <div key={i} className="bg-card rounded-xl border border-line p-4 flex gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-heading font-semibold text-ink text-sm">{alt.name}</h4>
                    <span className="text-xs text-sub bg-ink/5 px-2 py-0.5 rounded">{alt.price}</span>
                  </div>
                  <p className="text-sub text-sm">{alt.verdict}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3">How to Migrate from remove.bg</h3>
          <p className="text-sub leading-relaxed mb-4">
            If you were using remove.bg for product photo processing, switching to BatchBG takes 30 seconds: open batchbg.com, drop your images, click remove. No account, no API key, no credit card — ideal for <a href="/bulk-background-remover/" className="text-accent hover:underline">batch processing</a> at any scale. The workflow is identical but with no per-image cost and no upload — your images stay on your device. Perfect for creating <a href="/amazon-white-background/" className="text-accent hover:underline">Amazon-compliant photos</a>.
          </p>
          <p className="text-sub leading-relaxed mb-4">
            For API users, we are building a drop-in compatible API endpoint that accepts the same request format as remove.bg&apos;s v1.0 API. <a href="/blog/remove-bg-shutting-down-migration/" className="text-accent hover:underline">Read our full migration guide</a> for developers — status, caveats, and the options that work today.
          </p>

          <h3 className="font-heading text-xl font-semibold text-ink mb-3 mt-8">Why Local Processing Is the Future</h3>
          <p className="text-sub leading-relaxed mb-4">
            The remove.bg shutdown illustrates a fundamental risk of cloud-dependent tools: when the company changes strategy, your workflow breaks. Local processing — where the AI model runs on your own device — eliminates this dependency entirely. BatchBG uses ONNX Runtime Web to run the same u2netp and BiRefNet models that cloud services use, but entirely within your browser. There is no server to shut down, no subscription to cancel, no API to deprecate. The tool works as long as your browser works.
          </p>
        </article>

        <div className="mt-12">
          <h2 className="font-heading text-2xl font-bold text-ink mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is BatchBG really a replacement for remove.bg?", a: "Yes. BatchBG offers the same core feature — AI background removal — but runs locally in your browser instead of on remote servers. It is free, unlimited, and has no shutdown risk because there is no server to turn off." },
              { q: "Why did remove.bg shut down?", a: "Canva acquired remove.bg in 2021 and consolidated background removal into the Canva platform. The standalone website shut down on December 1, 2026 and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. As of December 5, 2026, api.remove.bg still returns HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Background removal continues inside Canva Pro ($14.99/month) without batch or API support." },
              { q: "Can I migrate my remove.bg API integration?", a: "A drop-in API compatible with remove.bg\'s v1.0 format is in planning, but it is not live and has no committed release date - do not build your December migration around it. Plan on Leonardo.ai code changes or the local in-browser route, both of which work today." },
              { q: "Is the quality comparable to remove.bg?", a: "BatchBG uses u2netp for instant processing (comparable to remove.bg standard) and BiRefNet for HD mode (comparable to remove.bg HD). Both run locally. In our tests, BiRefNet produces equivalent or better edge quality on product photography." },
              { q: "Will BatchBG ever charge per image?", a: "No. Batch processing is free and unlimited by design — it runs on your device, so there is no server cost to pass on. Optional Pro features (API access, team presets, custom models) may be added later as paid upgrades, but core batch processing stays free." },
              { q: "Can I remove backgrounds from many images at once for free?", a: "Yes — that is exactly what BatchBG does. Drop an entire folder of images, and every background is removed in one pass with no per-image charge, no credits, and no watermark. Unlike remove.bg's credit-based pricing, where each image consumes paid credits, batch processing here is unlimited because the AI runs locally on your own device." },
              { q: "What if I already paid for remove.bg credits?", a: "They expired on December 1, 2026 and were non-refundable. The move before that date was to process any backlog on remove.bg, then switch to BatchBG for ongoing work." },
            ].map((faq, i) => (
              <details key={i} className="bg-card rounded-xl border border-line p-5 group">
                <summary className="font-heading font-semibold text-ink cursor-pointer list-none flex items-center justify-between">
                  {faq.q} <span className="text-sub group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-sub text-sm mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            dateModified: "2026-12-09",
            mainEntity: [
              { "@type": "Question", name: "Is BatchBG really a replacement for remove.bg?", acceptedAnswer: { "@type": "Answer", text: "Yes. BatchBG offers the same core feature — AI background removal — but runs locally in your browser instead of on remote servers. It is free, unlimited, and has no shutdown risk." } },
              { "@type": "Question", name: "Why did remove.bg shut down?", acceptedAnswer: { "@type": "Answer", text: "Canva acquired remove.bg in 2021 and consolidated background removal into the Canva platform. The standalone website shut down on December 1, 2026 and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. As of December 5, 2026, api.remove.bg still returns HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Background removal continues inside Canva Pro ($14.99/month) without batch or API support." } },
              { "@type": "Question", name: "Can I migrate my remove.bg API integration?", acceptedAnswer: { "@type": "Answer", text: "A drop-in API compatible with remove.bg\'s v1.0 format is in planning but not live yet, with no committed release date." } },
              { "@type": "Question", name: "Is the quality comparable to remove.bg?", acceptedAnswer: { "@type": "Answer", text: "BatchBG uses u2netp for instant processing (comparable to remove.bg standard) and BiRefNet for HD mode (comparable to remove.bg HD). Both run locally." } },
              { "@type": "Question", name: "Will BatchBG ever charge per image?", acceptedAnswer: { "@type": "Answer", text: "No. Batch processing is free and unlimited by design — it runs on your device, so there is no server cost to pass on." } },
              { "@type": "Question", name: "Can I remove backgrounds from many images at once for free?", acceptedAnswer: { "@type": "Answer", text: "Yes. Drop an entire folder and every background is removed in one pass with no per-image charge, no credits, and no watermark. Because processing runs locally, batch volume costs nothing extra — unlike credit-based tools where each image consumes paid credits." } },
              { "@type": "Question", name: "What if I already paid for remove.bg credits?", acceptedAnswer: { "@type": "Answer", text: "They expired on December 1, 2026 and were non-refundable. The move before that date was to process any backlog on remove.bg, then switch to BatchBG for ongoing work." } },
            ],
          }),
        }} />
      </section>
    </>
  );
}
