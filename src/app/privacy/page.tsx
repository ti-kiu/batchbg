import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Privacy Policy | BatchBG",
  description: "BatchBG privacy policy. Your images are processed entirely in your browser — we never collect, store, or transmit your files.",
  alternates: { canonical: "https://batchbg.com/privacy/" },
};

export default function Privacy() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Privacy Policy', url: 'https://batchbg.com/privacy/' }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-bold text-3xl text-ink mb-6">Privacy Policy</h1>
      <p className="text-sub text-sm mb-8">Last updated: December 9, 2026</p>
      <div className="prose prose-gray max-w-none text-sub leading-relaxed space-y-6">
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Image Processing</h2>
          <p>All image processing in BatchBG happens entirely within your web browser using client-side JavaScript (ONNX Runtime WebAssembly). Your images are never uploaded to our servers or any third-party service. We have no access to your images at any point. Images remain on your device and are processed using your device&apos;s CPU.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Data We Collect</h2>
          <p>We collect anonymous usage analytics (page views, feature usage) through three services: <strong>Plausible Analytics</strong> (privacy-friendly and cookieless — no personal data, aggregated only), <strong>Google Analytics 4</strong> (aggregate pageviews and audience demographics), and <strong>Microsoft Clarity</strong> (session recording and heatmaps, privacy-filtered by default). None of them sees your images — all image processing stays in your browser.</p>
          <p>We do not collect: your images, filenames, or any content of the files you process.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Cookies</h2>
          <p>BatchBG itself does not store cookies or other data on your device beyond the browser&apos;s standard caching of static assets (HTML, CSS, JavaScript, and the AI model file). Analytics tools we use may set their own cookies: Google Analytics 4 sets a <code>_ga</code> measurement cookie, and Microsoft Clarity may set session cookies. We do not use tracking or advertising cookies of our own.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Third-Party Services</h2>
          <p><strong>Plausible Analytics:</strong> Privacy-friendly, cookieless analytics. No personal data collected. <a href="https://plausible.io/privacy" className="text-accent hover:underline" target="_blank" rel="noopener">Plausible Privacy Policy</a>.</p>
          <p><strong>Google Analytics 4:</strong> Used to measure aggregate pageviews and audience demographics. GA4 may set a measurement cookie (gtag/_ga) in your browser. <a href="https://business.google.com/us/analytics/privacy/" className="text-accent hover:underline" target="_blank" rel="noopener">Google Privacy Policy</a>.</p>
          <p><strong>Microsoft Clarity:</strong> Session-recording and heat analytics, aggregated and privacy-filtered by default. <a href="https://clarity.microsoft.com/terms" className="text-accent hover:underline" target="_blank" rel="noopener">Clarity Terms</a>.</p>
          <p><strong>Cloudflare:</strong> Content delivery network (CDN) for serving static files. Cloudflare processes standard HTTP request data (IP address, user agent) for security and performance. <a href="https://www.cloudflare.com/privacypolicy/" className="text-accent hover:underline" target="_blank" rel="noopener">Cloudflare Privacy Policy</a>.</p>
          <p><strong>jsDelivr CDN:</strong> Used to load ONNX Runtime WebAssembly files. Standard CDN logs may be recorded. <a href="https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-com" className="text-accent hover:underline" target="_blank" rel="noopener">jsDelivr Privacy Policy</a>.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Advertising &amp; Affiliate Links</h2>
          <p>Some pages on BatchBG contain affiliate links to third-party products and services (for example, image-editing software and marketplaces). If you click an affiliate link and make a purchase, we may earn a commission at no additional cost to you. Affiliate links are labeled <code>rel="sponsored nofollow"</code> and are disclosed on the pages where they appear.</p>
          <p>We participate in affiliate programs operated by third-party networks (including Admitad). When you follow an affiliate link, the destination site and the affiliate network may set their own cookies and process data under their own privacy policies. We do not control and are not responsible for their data practices.</p>
          <p>BatchBG may display third-party advertisements, including ads served by Google. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or www.aboutads.info (https://www.aboutads.info).</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Your Rights (GDPR)</h2>
          <p>If you are in the European Economic Area (EEA), you have the following rights under GDPR:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li><strong>Right to Access:</strong> Request a copy of personal data we hold about you.</li>
            <li><strong>Right to Rectification:</strong> Request correction of inaccurate personal data.</li>
            <li><strong>Right to Erasure:</strong> Request deletion of your personal data.</li>
            <li><strong>Right to Restrict Processing:</strong> Request restriction of processing your personal data.</li>
            <li><strong>Right to Data Portability:</strong> Request transfer of your data in a machine-readable format.</li>
            <li><strong>Right to Object:</strong> Object to processing of your personal data.</li>
          </ul>
          <p className="mt-2">Since we do not collect personal data through BatchBG, these rights primarily apply to any correspondence you initiate with us. To exercise these rights, contact us at privacy@batchbg.com.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Your Rights (CCPA)</h2>
          <p>If you are a California resident, you have rights under the California Consumer Privacy Act (CCPA):</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li><strong>Right to Know:</strong> We do not sell personal information. We collect only anonymous, aggregated analytics.</li>
            <li><strong>Right to Delete:</strong> Request deletion of any personal information we may have.</li>
            <li><strong>Right to Opt-Out:</strong> We do not sell personal information, so there is nothing to opt out of.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Data Retention</h2>
          <p>We do not retain any user data on our servers. Plausible keeps aggregated analytics for 12 months before automatic deletion; Google Analytics 4 and Microsoft Clarity retain data under their own published retention policies. No image data is stored anywhere — it never leaves your device.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Children&apos;s Privacy</h2>
          <p>BatchBG is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. We will notify users of any material changes by updating the &quot;Last updated&quot; date at the top of this page. Continued use of BatchBG after changes constitutes acceptance of the updated policy.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink mb-2">Contact</h2>
          <p>For privacy questions or to exercise your rights, contact:</p>
          <p className="mt-2"><strong>Email:</strong> privacy@batchbg.com</p>
          <p><strong>Response time:</strong> Within 30 days of receiving your request.</p>
        </div>

        <h2 id="personalized-advertising" className="text-2xl font-bold text-ink mt-10 mb-4">Personalized Advertising &amp; Opt-Out</h2>
        <p className="text-sub leading-relaxed mb-4">
          Google and its advertising partners may use cookies or device identifiers to serve ads based on your prior visits to this site or other websites (interest-based advertising). You can opt out of personalized advertising at any time via <a href="https://adssettings.google.com/" className="text-accent hover:underline" rel="noopener noreferrer">Google Ads Settings</a> or the <a href="https://optout.networkadvertising.org/" className="text-accent hover:underline" rel="noopener noreferrer">Network Advertising Initiative opt-out page</a>.
        </p>
      </div>
    </article>
    </>
  );
}
