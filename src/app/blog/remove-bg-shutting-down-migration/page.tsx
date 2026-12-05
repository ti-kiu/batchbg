import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "remove.bg Shutting Down: Migration Guide & Alternatives (Dec 2026) | BatchBG",
  description: "remove.bg shut down December 1, 2026.",
  keywords:
    "remove.bg shutting down, remove bg migration, remove.bg alternative 2026, remove.bg API migration",
  alternates: { canonical: "https://batchbg.com/blog/remove-bg-shutting-down-migration/" },
  openGraph: {
    title: "remove.bg Shutting Down: Migration Guide & Alternatives (Dec 2026)",
    description: "remove.bg shut down December 1, 2026.",
    url: "https://batchbg.com/blog/remove-bg-shutting-down-migration/",
    siteName: "BatchBG",
    type: "article",
  },
};

export default function RemoveBgMigration() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Blog', url: 'https://batchbg.com/blog/remove-bg-shutting-down-migration/' }, { name: 'remove.bg Migration', url: 'https://batchbg.com/blog/remove-bg-shutting-down-migration/' }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "remove.bg Shutting Down: Your Complete Migration Guide",
            description: "remove.bg shut down December 1, 2026.",
            author: { "@type": "Organization", name: "BatchBG", url: "https://batchbg.com" },
            publisher: { "@type": "Organization", name: "BatchBG", url: "https://batchbg.com" },
            datePublished: "2026-09-18",
            dateModified: "2026-12-05",
            url: "https://batchbg.com/blog/remove-bg-shutting-down-migration/",
            mainEntityOfPage: "https://batchbg.com/blog/remove-bg-shutting-down-migration/",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "When did remove.bg shut down?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The standalone website closed December 1, 2026 at 9:00 CET and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Unused credits were set to expire with no refund.",
                },
              },
              {
                "@type": "Question",
                name: "Will my remove.bg account data be deleted?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "remove.bg said processed images stored on its servers would be deleted after shutdown, with no recovery option. The export path before December 1 was Dashboard → History → Download All.",
                },
              },
              {
                "@type": "Question",
                name: "Can I get a refund for unused credits?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. remove.bg's terms said unused credits expire on the shutdown date with no refund, and that date — December 1, 2026 — has passed. The way to use credits already paid for was to process the backlog before December 1.",
                },
              },
              {
                "@type": "Question",
                name: "Is Canva's built-in background remover a good replacement?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It works for single images if you already pay for Canva Pro ($14.99/month). However, it has no batch processing, no API access, and requires uploading images to Canva's servers. For bulk workflows, BatchBG is a better fit.",
                },
              },
              {
                "@type": "Question",
                name: "Will the remove.bg API keep working after shutdown?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The standalone website now redirects to Canva, and the API documentation redirects to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Canva is directing API users to Leonardo.Ai, which uses a different request format and pricing model.",
                },
              },
              {
                "@type": "Question",
                name: "What is the fastest way to migrate 1,000+ images?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Before December 1, the fastest path for a queued backlog was to spend remaining remove.bg credits. For ongoing work, switch to BatchBG — it handles unlimited batch sizes with no per-image cost. Upload your folder, select background mode, click once, download a ZIP.",
                },
              },
            ],
          }),
        }}
      />
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-error-bg text-error px-3 py-1.5 rounded-full text-sm font-medium mb-3">
          Shutdown: December 1, 2026
        </div>
        <p className="text-sub text-sm mb-2">September 18, 2026 · 6 min read</p>
        <div className="mb-6 rounded-xl overflow-hidden">
          <img src="/demo/portrait-after.jpg" alt="Portrait with background removed" className="w-full h-48 object-cover" loading="lazy" />
        </div>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-ink mb-4">
          remove.bg Shutting Down: Your Complete Migration Guide
        </h1>
        <p className="text-sub text-lg leading-relaxed">
          remove.bg&apos;s standalone website closed December 1, 2026 at 9:00 CET. Here is everything you needed to do before that date — plus free alternatives that work today.
        </p>
      </div>

      <div className="prose prose-gray max-w-none">
              <div className="bg-accent/5 border border-accent/30 rounded-xl p-5 mb-8">
        <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-2">Updated December 5, 2026</p>
        <p className="text-sm text-sub">remove.bg shut down on December 1, 2026. The FAQ stated verbatim: &ldquo;The standalone website will no longer be available from 1 December 2026 at 9:00am CET.&rdquo; The checklist below is ordered so the highest-loss steps come first.</p>
      </div>
<h2 className="font-heading text-2xl font-bold text-ink mb-4">What Is Happening</h2>
        <p className="text-sub leading-relaxed mb-4">
          Canva, which acquired remove.bg in 2021, is consolidating all background removal into the Canva ecosystem. The standalone remove.bg website shut down on December 1, 2026 and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. Background removal continues as a feature inside Canva Pro ($14.99/month), but without batch processing, API access, or the per-image pricing model that made remove.bg popular with developers and high-volume sellers.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          By widely cited industry estimates, remove.bg processed around 10 million images per month — whichever exact figure you use, the migration wave is large. If you relied on remove.bg for any part of your workflow, the plan had to be in place before December 1.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-8">Migration Checklist</h2>
        <p className="text-sub leading-relaxed mb-4">
          Work through this list in order. Items marked URGENT were the ones to complete in the final week before shutdown:
        </p>
        <div className="space-y-4 mb-8">
          {[
            { priority: "URGENT", title: "Use remaining credits", desc: "Any unused Pay-As-You-Go credits were set to expire on December 1, with no refund, no transfer, and no grace period. The move before that date was to log into the remove.bg dashboard and process the backlog. A balance of 500+ credits was worth a batch session in the final days." },
            { priority: "URGENT", title: "Export your processing history", desc: "The step before December 1 was to download images processed and stored on remove.bg's servers via Dashboard → History → Download All. remove.bg said these files would be permanently deleted after shutdown, with no recovery option." },
            { priority: "URGENT", title: "Cancel auto-renewal", desc: "If you had a subscription plan (not pay-as-you-go), the move was to cancel auto-renewal before December 1. remove.bg's billing system may charge you for a full month even if the service shut down mid-cycle. Check your Stripe or PayPal recurring payments." },
            { priority: "HIGH", title: "Test an alternative tool", desc: "This step was not something to leave until December 1. Testing BatchBG or another tool with a sample batch of 20–30 images showed the workflow, quality, and speed before you depended on it. Switching under deadline pressure leads to mistakes." },
            { priority: "HIGH", title: "Update API integrations", desc: "If you use the remove.bg API (api.remove.bg/v1.0/removebg) in scripts, e-commerce platforms, or CI/CD pipelines, the plan was to update them before December 1. The standalone website now redirects to Canva, and the API documentation redirects to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. See the API migration section below for code changes." },
            { priority: "MEDIUM", title: "Inform your team", desc: "If multiple people in your organization used remove.bg — designers, photographers, listing managers — the shutdown date has passed and everyone needs the replacement tool. Document the new workflow in your internal wiki." },
            { priority: "MEDIUM", title: "Update bookmarks and documentation", desc: "Replace remove.bg bookmarks with your new tool. Update any internal SOPs, onboarding docs, or training materials that reference remove.bg." },
          ].map((item, i) => (
            <div key={i} className="bg-card rounded-xl border border-line p-5 flex gap-4">
              <span className={`text-xs font-bold px-2 py-1 rounded self-start flex-shrink-0 ${item.priority === "URGENT" ? "bg-error-bg text-error" : item.priority === "HIGH" ? "bg-amber-50 text-amber-700" : "bg-accent-bg text-accent"}`}>
                {item.priority}
              </span>
              <div>
                <h3 className="font-heading font-semibold text-ink mb-1">{item.title}</h3>
                <p className="text-sub text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mb-4">For API Users</h2>
        <p className="text-sub leading-relaxed mb-4">
          The standalone website now redirects to Canva, and the API documentation redirects to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Canva is directing API users to Leonardo.Ai, which uses a different request format, different authentication (API key vs OAuth), and a credit-based pricing model. Leonardo.Ai is not a drop-in replacement — your code will need significant changes.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          If you need a drop-in replacement, we are building a compatible API that accepts the same request format. Here is what your current remove.bg API call looks like and what changes:
        </p>

        <div className="bg-ink rounded-xl p-5 mb-6 not-prose overflow-x-auto">
          <pre className="text-sm text-white/90 font-mono">
{`// Current remove.bg API call
curl -H "X-Api-Key: YOUR_KEY" \\
  -F "image_file=@photo.jpg" \\
  -F "size=auto" \\
  -o output.png \\
  https://api.remove.bg/v1.0/removebg

// Planned target format — API not live yet, no committed date
curl -H "X-Api-Key: YOUR_KEY" \\
  -F "image_file=@photo.jpg" \\
  -F "size=auto" \\
  -o output.png \\
  https://api.batchbg.com/v1.0/removebg`}
          </pre>
        </div>

        <p className="text-sub leading-relaxed mb-4">
          A BatchBG API is in planning — the example below shows the target format (same parameters as remove.bg: image_file, image_url, size, type, format, and bg_color), but it is <strong>not live yet and has no committed release date</strong>. Do not build a December migration around it: plan on Leonardo.ai code changes or on the local in-browser route, both of which work today. When the API ships, the URL-swap example below becomes accurate. <a href="/remove-bg-alternative/" className="text-accent hover:underline">Check the alternative page for API status</a>.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-8"><a href="/blog/best-bulk-background-remover-2026/" className="text-accent hover:underline">Free Alternatives Comparison</a></h2>
        <p className="text-sub leading-relaxed mb-4">
          We evaluated every major alternative on price, batch support, privacy, and shutdown risk:
        </p>
        <div className="bg-card rounded-xl border border-line overflow-hidden mb-6 not-prose">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-ink text-white">
                <th className="text-left p-3 font-semibold">Alternative</th>
                <th className="text-left p-3 font-semibold">Price</th>
                <th className="text-left p-3 font-semibold">Batch</th>
                <th className="text-left p-3 font-semibold">Privacy</th>
                <th className="text-left p-3 font-semibold">Shutdown Risk</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["BatchBG", "Free, unlimited", "No limit", "100% local", "None — browser-based"],
                ["Canva BG Remover", "Canva Pro ($14.99/mo)", "No batch", "Server", "Low (Canva is stable)"],
                ["Leonardo.ai", "Credits-based", "API only", "Server", "Low (VC-funded)"],
                ["PhotoRoom", "$9.99–$23.99/mo", "50 images", "Server", "Medium (startup)"],
                ["Removal.AI", "$0.07–$0.15/image", "Unlimited (paid)", "Server", "Medium (startup)"],
                ["Backgroundless.io", "$49 one-time", "40 images", "Local", "Low (one-time purchase)"],
                ["batchtool.com", "Free", "Unlimited", "Local", "Low (no server)"],
              ].map(([name, price, batch, priv, risk], i) => (
                <tr key={i} className="border-t border-line">
                  <td className="p-3 font-medium text-ink">{name}</td>
                  <td className="p-3 text-sub">{price}</td>
                  <td className="p-3 text-sub">{batch}</td>
                  <td className="p-3 text-sub">{priv}</td>
                  <td className="p-3 text-sub">{risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-8">Why This Matters</h2>
        <p className="text-sub leading-relaxed mb-4">
          remove.bg processed an estimated 10 million images per month. That volume of monthly processing represents a massive user base that needs to find a new solution. The shutdown is not just a product change — it is a market-level disruption in the background removal space. These users are going somewhere.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          The deeper lesson: cloud-dependent tools carry inherent risk. When a company changes strategy, gets acquired, or shuts down, your workflow breaks overnight. Local processing — where the AI model runs on your own device — eliminates this dependency. BatchBG uses ONNX Runtime Web to run u2netp and BiRefNet models entirely in your browser. There is no server to shut down, no subscription to cancel, no API to deprecate.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mb-4 mt-8">Timeline: Key Dates</h2>
        <div className="space-y-3 mb-6 not-prose">
          {[
            { date: "September 2026", event: "remove.bg announces shutdown. Users begin searching for alternatives." },
            { date: "October 2026", event: "Last month to test alternatives and validate output quality against your existing workflow." },
            { date: "November 2026", event: "Final month before shutdown. Remaining credits, processing history, and API integrations were the priorities." },
            { date: "December 1, 2026", event: "Shutdown at 9:00 CET. The standalone website shut down and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone." },
            { date: "Q1 2027", event: "Canva fully integrates background removal into Canva Pro. No standalone option." },
          ].map((item, i) => (
            <div key={i} className="bg-card rounded-xl border border-line p-4 flex gap-4">
              <span className="text-xs font-bold px-2 py-1 rounded bg-ink text-white self-start flex-shrink-0 whitespace-nowrap">
                {item.date}
              </span>
              <p className="text-sub text-sm">{item.event}</p>
            </div>
          ))}
        </div>

        <div className="bg-success-bg rounded-xl p-6 not-prose mb-8">
          <h3 className="font-heading font-semibold text-ink mb-2">Switch to BatchBG Today</h3>
          <p className="text-sub text-sm mb-4">Free, unlimited, 100% local. No account, no credits, no shutdown risk. Test it with <a href="/remove-background-from-product-photos/" className="text-accent hover:underline">your existing product photos</a> in 30 seconds.</p>
          <a href="/" className="inline-block bg-success text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-success/90 transition-colors">
            Try BatchBG Free →
          </a>
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mb-6 mt-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: "When did remove.bg shut down?", a: "The standalone website closed December 1, 2026 at 9:00 CET and now redirects to Canva. Desktop apps, mobile apps, and the Photoshop plugin were scheduled to stop the same day. Canva is directing API users to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Unused credits were set to expire with no refund." },
            { q: "Will my remove.bg account data be deleted?", a: "remove.bg said processed images stored on its servers would be deleted after shutdown, with no recovery option. The export path before December 1 was Dashboard → History → Download All." },
            { q: "Can I get a refund for unused credits?", a: "No. remove.bg's terms said unused credits expire on the shutdown date with no refund, and that date — December 1, 2026 — has passed. The way to use credits already paid for was to process the backlog before December 1." },
            { q: "Is Canva's built-in background remover a good replacement?", a: "It works for single images if you already pay for Canva Pro ($14.99/month). However, it has no BATCH_PROCESSING_LINK, no API access, and requires uploading images to Canva's servers. For bulk workflows, BatchBG is a better fit." },
            { q: "Will the remove.bg API keep working after shutdown?", a: "The standalone website now redirects to Canva, and the API documentation redirects to Leonardo.Ai. As of December 5, 2026, api.remove.bg still responds with HTTP 403 authentication errors, not HTTP 410 Gone — do not rely on it. Canva is directing API users to Leonardo.Ai, which uses a different request format and pricing model." },
            { q: "What is the fastest way to migrate 1,000+ images?", a: "Before December 1, the fastest path for a queued backlog was to spend remaining remove.bg credits. For ongoing work, switch to BatchBG — it handles unlimited batch sizes with no per-image cost. Upload your folder, select background mode, click once, download a ZIP." },
          ].map((faq, i) => (
            <details key={i} className="bg-card rounded-xl border border-line p-5 group">
              <summary className="font-heading font-semibold text-ink cursor-pointer list-none flex items-center justify-between">
                {faq.q} <span className="text-sub group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-sub text-sm mt-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.a.replace("BATCH_PROCESSING_LINK", '<a href="/bulk-background-remover/" class="text-accent hover:underline">batch processing</a>') }} />
            </details>
          ))}
        </div>
      </div>

      <p className="text-sub mt-6">
        <strong>Related:</strong> Want to compare all alternatives side by side? See our <a href="/blog/best-bulk-background-remover-2026/" className="text-accent hover:underline">2026 bulk background remover comparison</a>.
      </p>
    </article>
    </>
  );
}
