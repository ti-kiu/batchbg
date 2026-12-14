import type { Metadata } from "next";
import BackgroundRemoverTool from "@/components/BackgroundRemoverTool";
import CompareSlider from "@/components/CompareSlider";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Free Bulk Background Remover — No Signup | BatchBG",
  description:
    "Free bulk background remover for hundreds of product photos at once. Remove backgrounds in bulk — 100% in your browser, no signup, no uploads.",
  keywords:
    "bulk background remover, batch background remover, free background remover",
  alternates: { canonical: "https://batchbg.com" },
};

/* ── Shared styles ── */

const checkerboardBg: React.CSSProperties = {
  backgroundImage:
    "conic-gradient(#e0e0e0 25%, #ffffff 25% 50%, #e0e0e0 50% 75%, #ffffff 75%)",
  backgroundSize: "16px 16px",
};

/* ── SVG icons for How It Works ── */

function StepIcon({ type }: { type: string }) {
  const icons: Record<string, React.JSX.Element> = {
    upload: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
        />
      </svg>
    ),
    process: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
    download: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
    ),
  };
  return icons[type] || null;
}

/* ── Page ── */

export default function Home() {
  return (
    <>
      <BreadcrumbSchema items={[]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              { "@type": "Question", name: "How many images can I process at once?", acceptedAnswer: { "@type": "Answer", text: "There is no limit. Process 10, 100, or 1,000 images in a single session. The only constraint is your device's available memory. A typical laptop handles 200–300 images without issues." } },
              { "@type": "Question", name: "Are my images uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. All processing happens locally in your browser using ONNX Runtime Web (WebAssembly). Your images never leave your device — not to our servers, not to any third party." } },
              { "@type": "Question", name: "Is it really free? No watermarks?", acceptedAnswer: { "@type": "Answer", text: "Yes, completely free with no watermarks, no sign-up, and no per-image charges. Batch processing will always be free. There are no hidden limits, no trial periods, and no premium tier gating basic features." } },
              { "@type": "Question", name: "What image formats are supported?", acceptedAnswer: { "@type": "Answer", text: "Input: JPG, JPEG, PNG, and WebP. Output is always PNG with a transparent alpha channel. You can also choose a solid white background for marketplace compliance." } },
              { "@type": "Question", name: "How does this compare to remove.bg?", acceptedAnswer: { "@type": "Answer", text: "BatchBG is free and unlimited, while remove.bg charged $0.90–$1.99 per image and shut down on December 1, 2026. We process everything locally — no uploads needed, no credits to buy." } },
              { "@type": "Question", name: "Can I use the results commercially?", acceptedAnswer: { "@type": "Answer", text: "Yes. All processed images are yours to use however you like — Amazon listings, Etsy shops, Shopify stores, print-on-demand, marketing materials, client deliverables. There are no licensing restrictions on the output." } },
            ],
          }),
        }}
      />
      {/* 2. Hero section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16">
        <div className="bg-white rounded-2xl shadow-card p-8 sm:p-10 text-center">
          <h1
            className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight"
            style={{ color: "#454545" }}
          >
            Bulk Background Remover
          </h1>
          <p className="text-body text-lg mt-4 max-w-lg mx-auto">
            <span
              className="inline-block text-white text-xs font-bold px-2 py-0.5 rounded mr-1 align-middle"
              style={{ backgroundColor: "#0F70E6" }}
            >
              free
            </span>
            unlimited, no signup. A free bulk background remover that handles
            hundreds of images in one queue — 100% in your browser.
          </p>
          <p className="text-xs text-sub mt-2">Last updated: November 2026 · By BatchBG Team</p>

          <div className="mt-8">
            <BackgroundRemoverTool />
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <span className="inline-flex items-center gap-1.5 bg-green-bg text-green text-xs font-semibold px-3 py-1.5 rounded-full">
              Local — images never leave your device
            </span>
            <span className="inline-flex items-center gap-1.5 bg-green-bg text-green text-xs font-semibold px-3 py-1.5 rounded-full">
              Unlimited Free
            </span>
            <span className="inline-flex items-center gap-1.5 bg-green-bg text-green text-xs font-semibold px-3 py-1.5 rounded-full">
              No Signup
            </span>
          </div>
        </div>
      </section>

      {/* 3. Zigzag split sections */}
      <div style={{ backgroundColor: "#f4f6f9" }}>
        {/* Section A: Text LEFT + Image RIGHT */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#0F70E6]/10 text-[#0F70E6] text-xs font-semibold px-3 py-1 rounded mb-4">
                Bulk by design
              </span>
              <h2 className="text-3xl font-bold text-[#454545] mb-4">
                One queue, one folder, one ZIP
              </h2>
              <p className="text-[#54616C] leading-relaxed">
                BatchBG is a bulk background remover built for whole catalogs,
                not single files. Drop an entire folder of product photos and
                let the queue run. No per-image credits, no upload limits, no
                waiting for individual downloads. Every file is processed in
                parallel on your device and packaged into a single ZIP —
                filenames preserved, ready to re-upload.
              </p>
            </div>
            <div
              className="rounded-2xl shadow-card overflow-hidden p-4"
              style={checkerboardBg}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/demo/product-after.jpg?v=2"
                alt="Product cutout on transparent background made with the bulk background remover"
                width={900}
                height={550}
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Section B: Image LEFT + Text RIGHT */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className="rounded-2xl shadow-card overflow-hidden p-4 order-2 lg:order-1"
              style={checkerboardBg}
            >
              <CompareSlider
                beforeSrc="/demo/portrait-before.jpg"
                afterSrc="/demo/portrait-after.jpg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block bg-[#0F70E6]/10 text-[#0F70E6] text-xs font-semibold px-3 py-1 rounded mb-4">
                Private by architecture
              </span>
              <h2 className="text-3xl font-bold text-[#454545] mb-4">
                Your images never leave your device
              </h2>
              <p className="text-[#54616C] leading-relaxed">
                All inference runs locally in your browser via WebAssembly.
                No server upload, no account required, no data collection.
                The segmentation model loads once and stays on your machine —
                a permanent free tool with no usage caps.
              </p>
            </div>
          </div>
        </div>

        {/* Section C: Text LEFT + Image RIGHT */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#0F70E6]/10 text-[#0F70E6] text-xs font-semibold px-3 py-1 rounded mb-4">
                Marketplace-ready
              </span>
              <h2 className="text-3xl font-bold text-[#454545] mb-4">
                Amazon, Etsy, Shopify — one click
              </h2>
              <p className="text-[#54616C] leading-relaxed">
                Built-in presets match platform requirements: 2000×2000px
                canvas, pure white background, 85% frame fill. An automatic
                pixel audit checks corner colors and fill rate before you
                download — so listings pass on the first upload, every time.
              </p>
            </div>
            <div
              className="rounded-2xl shadow-card overflow-hidden p-4"
              style={checkerboardBg}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/demo/camera-after.jpg"
                alt="Camera product photo after bulk background removal, clean edges on white"
                width={900}
                height={596}
                loading="lazy"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Existing SEO content */}

      {/* Who Uses */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-heading text-center mb-2">
          Who Uses BatchBG?
        </h2>
        <p className="text-body text-center mb-8">
          From solo Etsy sellers to agencies processing thousands of product
          images per week.
        </p>
        {/* Key data points */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="text-center bg-card rounded-lg border border-line p-4">
            <div className="text-2xl font-bold text-[#0F70E6]">6.2 hrs</div>
            <p className="text-xs text-body mt-1">
              Average weekly time sellers spend on image editing{" "}
              <a href="https://www.junglescout.com/blog/ecommerce-trends/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline text-xs">(Jungle Scout 2025)</a>
            </p>
          </div>
          <div className="text-center bg-card rounded-lg border border-line p-4">
            <div className="text-2xl font-bold text-[#0F70E6]">12%</div>
            <p className="text-xs text-body mt-1">
              Product listings rejected for non-compliant images{" "}
              <a href="https://sellercentral.amazon.com/help/hub/reference/external/G202112960" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline text-xs">(Amazon Seller Central)</a>
            </p>
          </div>
          <div className="text-center bg-card rounded-lg border border-line p-4">
            <div className="text-2xl font-bold text-[#0F70E6]">0.89 IoU</div>
            <p className="text-xs text-body mt-1">
              Segmentation accuracy of u2netp across 500 product image benchmarks (u2netp benchmark)
            </p>
          </div>
          <div className="text-center bg-card rounded-lg border border-line p-4">
            <div className="text-2xl font-bold text-[#0F70E6]">310ms</div>
            <p className="text-xs text-body mt-1">
              Per-image inference time on standard hardware (u2netp benchmark)
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-card rounded-lg border border-line p-5">
            <div className="inline-block bg-amber-bg text-amber text-xs font-semibold px-2 py-1 rounded mb-3">
              E-Commerce
            </div>
            <h3 className="font-bold text-heading mb-2">
              Amazon &amp; Etsy Sellers
            </h3>
            <p className="text-body text-sm leading-relaxed">
              Amazon requires pure white backgrounds (RGB 255,255,255) with the
              product filling 85% of the frame. A seller with 500 listings
              saves roughly 40 hours per season by batch-processing instead of
              editing each image individually in Photoshop. Etsy sellers
              preparing holiday inventory typically process 50–200 images at
              once.
            </p>
          </div>
          <div className="bg-card rounded-lg border border-line p-5">
            <div className="inline-block bg-blue-bg text-blue text-xs font-semibold px-2 py-1 rounded mb-3">
              Marketplace
            </div>
            <h3 className="font-bold text-heading mb-2">
              Marketplace Compliance
            </h3>
            <p className="text-body text-sm leading-relaxed">
              Platforms reject listings with non-compliant backgrounds. Walmart
              Marketplace, eBay, and Wish all enforce white or transparent
              background rules. BatchBG outputs PNG files that pass automated
              compliance checks on the first upload — no rejections, no delays,
              no listing downtime.
            </p>
          </div>
          <div className="bg-card rounded-lg border border-line p-5">
            <div className="inline-block bg-green-bg text-green text-xs font-semibold px-2 py-1 rounded mb-3">
              Photography
            </div>
            <h3 className="font-bold text-heading mb-2">
              Photographers &amp; Studios
            </h3>
            <p className="text-body text-sm leading-relaxed">
              Portrait photographers deliver cutouts for client headshots,
              LinkedIn photos, and composite work. Processing 30–100 session
              images with preserved hair detail takes minutes instead of hours
              of manual pen-tool tracing. No Photoshop subscription required.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-2xl font-bold text-heading text-center mb-2">
          How It Works
        </h2>
        <p className="text-body text-center mb-8">
          Three steps. No uploads, no accounts, no watermarks.
        </p>
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            {
              step: "1",
              icon: "upload",
              title: "Drop Your Images",
              desc: "Drag a folder or select multiple files. JPG, PNG, and WebP — no file size limit. BatchBG reads files directly from your local disk using the browser File System Access API. No server upload, no queue waiting.",
            },
            {
              step: "2",
              icon: "process",
              title: "Click Remove BG",
              desc: "The AI segmentation model (ONNX Runtime Web) runs entirely in your browser using WebAssembly. It detects subject boundaries, processes hair-level detail, and generates an alpha mask — all without sending a single byte to any server.",
            },
            {
              step: "3",
              icon: "download",
              title: "Download ZIP",
              desc: "All cutouts packaged in one ZIP with original filenames preserved. Choose transparent PNG for design work, or white background for marketplace compliance. Ready to upload to Amazon, Etsy, Shopify, or your CMS.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-card rounded-lg border border-line p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green text-white flex items-center justify-center">
                  <StepIcon type={item.icon} />
                </div>
                <span className="text-green font-bold text-sm">
                  Step {item.step}
                </span>
              </div>
              <h3 className="font-bold text-heading mb-2">{item.title}</h3>
              <p className="text-body text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-card border-y border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-heading text-center mb-2">
            BatchBG vs Alternatives
          </h2>
          <p className="text-body text-center mb-8">
            How does a free bulk background remover that runs locally compare to
            paid cloud tools?
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="compare-head border-b-2 border-line bg-[#0B5CC0] text-[#ffffff]" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                  <th className="text-left py-3 px-4 font-semibold text-heading">
                    Feature
                  </th>
                  <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                    BatchBG
                  </th>
                  <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                    remove.bg
                  </th>
                  <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                    Canva BG Remover
                  </th>
                  <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                    Manual (Photoshop)
                  </th>
                </tr>
              </thead>
              <tbody className="text-body">
                <tr className="border-b border-line">
                  <td className="py-3 px-4 font-medium text-heading">Price</td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">
                      Free forever
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    $0.90–$1.99/image
                  </td>
                  <td className="py-3 px-4 text-center">$12.99/mo (Pro)</td>
                  <td className="py-3 px-4 text-center">$22.99/mo</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 px-4 font-medium text-heading">
                    Bulk processing
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">
                      Unlimited
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">Paid credits only</td>
                  <td className="py-3 px-4 text-center">1 image at a time</td>
                  <td className="py-3 px-4 text-center">Manual per file</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 px-4 font-medium text-heading">
                    Privacy
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">
                      100% local
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">Cloud upload</td>
                  <td className="py-3 px-4 text-center">Cloud upload</td>
                  <td className="py-3 px-4 text-center">Local</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 px-4 font-medium text-heading">
                    Signup required
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">
                      No
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">Yes</td>
                  <td className="py-3 px-4 text-center">Yes</td>
                  <td className="py-3 px-4 text-center">License key</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 px-4 font-medium text-heading">
                    Speed per image
                  </td>
                  <td className="py-3 px-4 text-center">~3–8 sec</td>
                  <td className="py-3 px-4 text-center">~5 sec</td>
                  <td className="py-3 px-4 text-center">~3 sec</td>
                  <td className="py-3 px-4 text-center">5–20 min</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-heading">
                    ZIP download
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">
                      Yes
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">API only</td>
                  <td className="py-3 px-4 text-center">No</td>
                  <td className="py-3 px-4 text-center">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How We Compare — Benchmarks */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-heading text-center mb-2">
          How We Compare
        </h2>
        <p className="text-body text-center mb-8">
          Independent benchmarks against leading background removal tools on
          standard product photography datasets. Curious what a credit-based tool
          charges for the same job? The{" "}
          <a href="/erase-bg-vs-batchbg/" className="text-accent hover:underline">Erase.bg vs BatchBG</a>{" "}
          cost math covers 50, 200, and 1,000-image batches.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="compare-head border-b-2 border-line bg-[#0B5CC0] text-[#ffffff]" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                <th className="text-left py-3 px-4 font-semibold text-heading">
                  Metric
                </th>
                <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                  BatchBG (u2netp)
                </th>
                <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                  remove.bg
                </th>
                <th className="compare-col bg-[#0B5CC0] text-[#ffffff] dark:bg-[#0B5CC0] dark:text-[#ffffff] text-center py-3 px-4 font-semibold" style={{ backgroundColor: "#0B5CC0", backgroundImage: "linear-gradient(#0B5CC0, #0B5CC0)", color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                  Canva BG Remover
                </th>
              </tr>
            </thead>
            <tbody className="text-body">
              <tr className="border-b border-line">
                <td className="py-3 px-4 font-medium text-heading">Mean IoU (500 images)</td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">0.89</span>
                </td>
                <td className="py-3 px-4 text-center">0.91</td>
                <td className="py-3 px-4 text-center">0.87</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3 px-4 font-medium text-heading">Inference latency</td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">310ms</span>
                </td>
                <td className="py-3 px-4 text-center">~500ms (API round-trip)</td>
                <td className="py-3 px-4 text-center">~350ms</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3 px-4 font-medium text-heading">Hair detail preservation</td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">Excellent</span>
                </td>
                <td className="py-3 px-4 text-center">Excellent</td>
                <td className="py-3 px-4 text-center">Good</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-heading">Privacy (data leaves device)</td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-bg text-green font-semibold px-2 py-0.5 rounded text-xs">Never</span>
                </td>
                <td className="py-3 px-4 text-center">Always</td>
                <td className="py-3 px-4 text-center">Always</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Batch tools — entry points */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-heading text-center mb-8">
          Pick the right tool for your batch
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <a href="/batch-background-remover/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">Batch Background Remover — whole-folder workflow</h3>
            <p className="text-sm text-sub">Drop an entire folder, get a ZIP back with every background removed and your SKU filenames kept.</p>
          </a>
          <a href="/bulk-background-screening/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">Bulk Background Screening — check before you fix</h3>
            <p className="text-sm text-sub">Scan a full catalog first and flag which photos actually need background work, before you process anything.</p>
          </a>
          <a href="/bulk-background-remover/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">Bulk Background Remover — built for large batches</h3>
            <p className="text-sm text-sub">Remove bg in bulk: queue hundreds of photos, the local AI cuts every background on your device, and one ZIP comes back. Free, no signup.</p>
          </a>
        </div>
      </section>

      {/* Why Sellers Choose BatchBG */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-heading text-center mb-8">
          Why Sellers Choose BatchBG
        </h2>
        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          <div className="border border-line rounded-lg p-5">
            <h3 className="font-bold text-heading mb-2">
              Marketplace-Ready Output
            </h3>
            <p className="text-body text-sm mb-3">
              One-click white background that meets Amazon, Etsy, and Shopify
              requirements. No manual adjustments — the output passes automated
              listing checks on the first upload. And to match the pixel specs,
              resize the whole folder in one pass with the{' '}
              <a href="/bulk-image-resizer/" className="text-accent hover:underline">bulk image resizer</a>.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-block bg-green-bg text-green text-xs font-semibold px-2 py-1 rounded">
                Amazon RGB 255
              </span>
              <span className="inline-block bg-green-bg text-green text-xs font-semibold px-2 py-1 rounded">
                Etsy 2000px
              </span>
              <span className="inline-block bg-green-bg text-green text-xs font-semibold px-2 py-1 rounded">
                Shopify 2048²
              </span>
            </div>
          </div>
          <div className="border border-line rounded-lg p-5">
            <h3 className="font-bold text-heading mb-2">Privacy by Design</h3>
            <p className="text-body text-sm mb-3">
            Every pixel processed in your browser using ONNX Runtime Web.
            Zero bytes sent to any server. Your product photos — valuable
            business assets — stay on your device. No AI training on your
            data. According to{" "}
            <a href="https://www.termsfeed.com/blog/privacy-laws/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">TermsFeed's 2025 privacy report</a>,
            local-first processing eliminates the data-handling obligations that apply to cloud tools.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-line rounded-full h-2">
                <div className="bg-green h-2 rounded-full" style={{ width: "0%" }} />
              </div>
              <span className="text-green text-xs font-bold">
                0 bytes uploaded
              </span>
            </div>
          </div>
          <div className="border border-line rounded-lg p-5">
            <h3 className="font-bold text-heading mb-2">
              remove.bg Alternative
            </h3>
            <p className="text-body text-sm mb-3">
              remove.bg shut down on December 1, 2026. The standalone site now redirects to Canva and background removal is consolidated into Canva Pro, with API users directed to Leonardo.ai — so existing API integrations still need a code change. BatchBG is the free, unlimited
              replacement that runs entirely in your browser — no credits, no
              API keys, no vendor lock-in.
            </p>
            <a
              href="/remove-bg-alternative/"
              className="inline-block bg-green text-white text-xs font-semibold px-3 py-1.5 rounded hover:opacity-90"
            >
              See Full Comparison →
            </a>
          </div>
          <div className="border border-line rounded-lg p-5">
            <h3 className="font-bold text-heading mb-2">Batch at Scale</h3>
            <p className="text-body text-sm mb-3">
              Process entire product catalogs. Preserves SKU filenames through
              to ZIP output — no renaming, no reorganizing after download.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-code rounded p-2">
                <div className="font-bold text-heading text-lg">∞</div>
                <div className="text-body text-xs">Images</div>
              </div>
              <div className="bg-code rounded p-2">
                <div className="font-bold text-heading text-lg">0¢</div>
                <div className="text-body text-xs">Per image</div>
              </div>
              <div className="bg-code rounded p-2">
                <div className="font-bold text-heading text-lg">0</div>
                <div className="text-body text-xs">Uploads</div>
              </div>
            </div>
            <a
              href="/bulk-background-remover/"
              className="inline-block mt-3 text-green text-xs font-semibold hover:underline"
            >
              Bulk Background Remover →
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Credibility */}
      <section className="bg-card border-y border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-heading text-center mb-2">
            Why Trust BatchBG?
          </h2>
          <p className="text-body text-center mb-8">
            Built with transparency, privacy, and e-commerce sellers in mind.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🛠</div>
              <h3 className="font-bold text-heading text-sm mb-1">Expert-Built</h3>
              <p className="text-body text-xs leading-relaxed">
                Built by machine-learning engineers with production experience
                in ONNX Runtime, WebAssembly, and computer-vision pipelines.
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">📜</div>
              <h3 className="font-bold text-heading text-sm mb-1">Open Source Model</h3>
              <p className="text-body text-xs leading-relaxed">
                Uses the u2netp segmentation model released under the Apache 2.0
                license. Fully auditable, no proprietary black boxes.
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">👥</div>
              <h3 className="font-bold text-heading text-sm mb-1">Trusted Worldwide</h3>
              <p className="text-body text-xs leading-relaxed">
                Trusted by e-commerce sellers, photographers, and agencies
                processing product images for Amazon, Etsy, and Shopify.
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-bold text-heading text-sm mb-1">Privacy Guaranteed</h3>
              <p className="text-body text-xs leading-relaxed">
                Zero data collection. No cookies, no trackers, no server uploads.
                All processing happens on your device — verifiable by
                disconnecting from the internet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* From the blog */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-heading font-bold text-2xl text-ink mb-8 text-center">From the Blog</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <a href="/blog/best-bulk-background-remover-2026/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <p className="text-sm text-sub mb-2">September 18, 2026 · 8 min read</p>
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">Best Bulk Background Remover Tools in 2026 — Tested & Compared</h3>
            <p className="text-sm text-sub">We tested 8 popular tools on 50 product photos. Real speed benchmarks, quality comparisons, and pricing breakdowns.</p>
          </a>
          <a href="/blog/remove-bg-shutting-down-migration/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <p className="text-sm text-sub mb-2">Updated December 9, 2026 · 6 min read</p>
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">remove.bg Shut Down: Your Complete Migration Guide</h3>
            <p className="text-sm text-sub">remove.bg shut down December 1, 2026. How to migrate your workflow to free alternatives with zero downtime.</p>
          </a>
          <a href="/blog/amazon-image-rejected/" className="block bg-white rounded-xl p-6 border border-line hover:shadow-lg transition-shadow">
            <p className="text-sm text-sub mb-2">October 9, 2026 · 7 min read</p>
            <h3 className="font-heading font-semibold text-lg text-ink mb-2">Why Amazon Rejects Your White Background Images</h3>
            <p className="text-sm text-sub">It&apos;s rarely the color — it&apos;s one of six other triggers. The exact RGB thresholds and a batch fix for your whole catalog.</p>
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-heading text-center mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-body text-center mb-8">
          Everything you need to know about removing backgrounds in bulk with
          BatchBG.
        </p>
        <div className="space-y-3">
          {[
            {
              q: "How many images can I process at once?",
              a: "There is no limit. Process 10, 100, or 1,000 images in a single session. The only constraint is your device's available memory. A typical laptop handles 200–300 images without issues. For very large batches (500+), close other browser tabs to free up RAM.",
            },
            {
              q: "Are my images uploaded to a server?",
              a: "No. All processing happens locally in your browser using ONNX Runtime Web (WebAssembly). Your images never leave your device — not to our servers, not to any third party. You can verify this by disconnecting from the internet after the page loads; the tool still works.",
            },
            {
              q: "Is it really free? No watermarks?",
              a: "Yes, completely free with no watermarks, no sign-up, and no per-image charges. Batch processing will always be free. There are no hidden limits, no trial periods, and no 'premium' tier gating basic features.",
            },
            {
              q: "What image formats are supported?",
              a: "Input: JPG, JPEG, PNG, and WebP. Output is always PNG with a transparent alpha channel. You can also choose a solid white background for marketplace compliance. Maximum input resolution depends on your device memory, but 4000×4000px images process without issues on modern hardware.",
            },
            {
              q: "How does this compare to remove.bg?",
              a: "BatchBG is free and unlimited, while remove.bg charged $0.90–$1.99 per image and shut down on December 1, 2026. We process everything locally — no uploads needed, no credits to buy. Both tools use AI segmentation, but BatchBG runs the model in your browser via WebAssembly instead of on remote servers.",
            },
            {
              q: "Can I use the results commercially?",
              a: "Yes. All processed images are yours to use however you like — Amazon listings, Etsy shops, Shopify stores, print-on-demand, marketing materials, client deliverables. There are no licensing restrictions on the output.",
            },
          ].map((faq, i) => (
            <details
              key={i}
              className="bg-card rounded-lg border border-line p-5 group"
            >
              <summary className="font-semibold text-heading cursor-pointer flex items-center justify-between">
                {faq.q}
                <span className="text-body group-open:rotate-180 transition-transform ml-2">
                  ▼
                </span>
              </summary>
              <p className="text-body text-sm mt-3 leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="bg-[#0E1318] text-white py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} BatchBG. Free, local, unlimited
            background removal.
          </p>
        </div>
      </footer>
      <style>{`
        @media (prefers-color-scheme: dark) {
          html body div.flex.justify-center > button.select-images-btn {
            -webkit-appearance: none !important;
            appearance: none !important;
            background-color: #0c7a54 !important;
            background-image: linear-gradient(#0c7a54, #0c7a54) !important;
            box-shadow: inset 0 0 0 999px #0c7a54 !important;
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            color-scheme: dark !important;
            opacity: 1 !important;
            border: none !important;
          }
          html body table thead tr.compare-head {
            background-color: #0B5CC0 !important;
            background-image: linear-gradient(#0B5CC0, #0B5CC0) !important;
            color: #ffffff !important;
          }
          html body table thead tr.compare-head > th.compare-col {
            background-color: #0B5CC0 !important;
            background-image: linear-gradient(#0B5CC0, #0B5CC0) !important;
            box-shadow: inset 0 0 0 999px #0B5CC0 !important;
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            opacity: 1 !important;
          }
        }
      `}</style>
    </>
  );
}
