import type { Metadata } from "next";
import { analyticsTags } from "@/lib/site-settings";
import { SiteEvents } from "@/lib/site-events";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://batchbg.com"),
  title: "Free Bulk Background Remover — Batch Photo Editor | BatchBG",
  description: "Remove backgrounds from unlimited product photos at once. 100% local browser processing, images never leave your device. Free, no signup, no upload limit.",
  keywords: "bulk background remover, batch background remover, free background remover, product photo editor",
  openGraph: {
    title: "Free Bulk Background Remover — No Signup",
    description: "Remove backgrounds from unlimited product photos at once. 100% local, no upload, no signup.",
    url: "https://batchbg.com",
    siteName: "BatchBG",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BatchBG — Free Bulk Background Remover" }],
  },
  alternates: { canonical: "https://batchbg.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-site-verification" content="BcgXSHOsrKZGKJ2CkS9DXxujm4VFaJoG-aNDPigoJtI" />
        <meta name="msvalidate.01" content="8D5AE51845CFE08F58F54A68CFF76D57" />
        <meta name="mitgo-verification" content="de01d27f-55eb-41ba-8f69-0ccea92048d5" />
        <meta name="google-adsense-account" content="ca-pub-8873531826264665" />
        {/* eslint-disable-next-line @next/next/no-sync-script-to-child */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8873531826264665"
          crossOrigin="anonymous"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${analyticsTags.clarity}");`,
          }}
        />
        <script
          id="site_events"
          data-clarity={analyticsTags.clarity}
          data-ga={analyticsTags.googleAnalytics}
          data-plausible={analyticsTags.plausible}
          data-endpoint="/api/_site/events"
          dangerouslySetInnerHTML={{
            __html: `window.__siteEventsSettings=${JSON.stringify({
              clarity: analyticsTags.clarity,
              googleAnalytics: analyticsTags.googleAnalytics,
              plausible: analyticsTags.plausible,
              endpoint: "/api/_site/events",
              client: "site_events",
            })};window.__siteEventCallShape='clarity("event", name);clarity("set", "funnel_step", name);window.clarity?.("event", name);window.clarity?.("set", "funnel_step", name)';window.__shipsiteClarity=function(name){var clarity=window.clarity;if(typeof clarity==="function"){clarity("event", name);clarity("set", "funnel_step", name);}else{window.clarity?.("event", name);window.clarity?.("set", "funnel_step", name);}};`,
          }}
        />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${analyticsTags.googleAnalytics}`}
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${analyticsTags.googleAnalytics}');
            `,
          }}
        />
        <script src="/assets/compliance.js"></script>
        <script src="/webmcp.js"></script>
        <script defer data-domain={analyticsTags.plausible} src="https://plausible.io/js/script.js"></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "BatchBG",
              url: "https://batchbg.com",
              description: "Free unlimited bulk background remover. 100% local processing, no upload required.",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Web Browser",
              publisher: {
                "@type": "Organization",
                name: "BatchBG",
                url: "https://batchbg.com",
              },
              datePublished: "2026-09-18",
              dateModified: "2026-11-13",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              featureList: ["Bulk background removal", "100% local processing", "No signup required", "Unlimited free usage"],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <SiteEvents />
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="BatchBG" width="32" height="32" className="flex-shrink-0" />
              <span className="font-bold text-xl text-ink">Batch<span className="text-green">BG</span></span>
            </a>
            <div className="hidden sm:flex items-center gap-6 text-sm text-sub">
              <a href="/batch-background-remover/" className="hover:text-ink transition-colors">Batch Remover</a>
              <a href="/remove-background-from-product-photos/" className="hover:text-ink transition-colors">Product Photos</a>
              <a href="/amazon-white-background/" className="hover:text-ink transition-colors">Amazon White BG</a>
              <a href="/remove-bg-alternative/" className="hover:text-ink transition-colors">remove.bg Alternative</a>
              <a href="/blog/best-bulk-background-remover-2026/" className="hover:text-ink transition-colors">Blog</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-line bg-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-semibold text-ink mb-3">Tools</h3>
                <ul className="space-y-2 text-sm text-sub">
                  <li><a href="/bulk-background-remover/" className="hover:text-ink">Bulk Background Remover</a></li>
                  <li><a href="/batch-background-remover/" className="hover:text-ink">Batch Background Remover</a></li>
                  <li><a href="/remove-background-from-product-photos/" className="hover:text-ink">Product Photo BG</a></li>
                  <li><a href="/batch-image-compressor/" className="hover:text-ink">Batch Image Compressor</a></li>
                  <li><a href="/bulk-image-resizer/" className="hover:text-ink">Bulk Image Resizer</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink mb-3">E-Commerce</h3>
                <ul className="space-y-2 text-sm text-sub">
                  <li><a href="/amazon-white-background/" className="hover:text-ink">Amazon White Background</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink mb-3">Alternatives</h3>
                <ul className="space-y-2 text-sm text-sub">
                  <li><a href="/remove-bg-alternative/" className="hover:text-ink">remove.bg Alternative</a></li>
                  <li><a href="/transparent-background/" className="hover:text-ink">Bulk Transparent Background</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink mb-3">Legal</h3>
                <ul className="space-y-2 text-sm text-sub">
                  <li><a href="/about/" className="hover:text-ink">About Us</a></li>
                  <li><a href="/privacy/" className="hover:text-ink">Privacy Policy</a></li>
                  <li><a href="/terms/" className="hover:text-ink">Terms of Service</a></li>
                  <li><a href="/contact/" className="hover:text-ink">Contact</a></li>
                  <li><a href="/how-we-test/" className="hover:text-ink">How We Test</a></li>
                  <li><a href="/troubleshooting/" className="hover:text-ink">Troubleshooting</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink mb-3">Blog</h3>
                <ul className="space-y-2 text-sm text-sub">
                  <li><a href="/blog/best-bulk-background-remover-2026/" className="hover:text-ink">Best Bulk BG Remover 2026</a></li>
                  <li><a href="/blog/remove-bg-shutting-down-migration/" className="hover:text-ink">remove.bg Migration Guide</a></li>
                  <li><a href="/blog/etsy-photo-requirements/" className="hover:text-ink">Etsy Photo Requirements</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-line text-sm text-sub flex flex-col sm:flex-row justify-between items-center gap-4">
              <p>© {new Date().getFullYear()} BatchBG. All images processed locally on your device.</p>
              <div className="flex items-center gap-3">
                <span className="tag t-green">🔒 100% Local</span>
                <span className="tag t-green">♾ Unlimited</span>
                <span className="tag t-green">🚫 No Signup</span>
              </div>
            </div>
          </div>
        </footer>
        {/* Privacy notice banner */}
        <div id="privacy-banner" className="fixed bottom-0 left-0 right-0 bg-white border-t border-line p-3 text-center text-xs text-sub z-50">
          <p>
            🔒 BatchBG processes images locally in your browser. We use Plausible (cookieless), Google Analytics 4, and Microsoft Clarity for anonymous usage statistics. Images themselves never leave your device.{" "}
            <a href="/privacy/" className="text-accent hover:underline">Privacy Policy</a>
          </p>
        </div>
      </body>
    </html>
  );
}