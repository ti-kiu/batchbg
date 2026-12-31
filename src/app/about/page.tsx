import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "About BatchBG — Who We Are",
  description: "BatchBG is a free bulk background remover that runs entirely in your browser. Your images never leave your device. Learn why we built it and who it is for.",
  alternates: { canonical: "https://batchbg.com/about/" },
};

export default function About() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'About', url: 'https://batchbg.com/about/' }]} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-bold text-3xl text-ink mb-6">About BatchBG</h1>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-ink mb-3">Why We Built BatchBG</h2>
        <p className="text-sub leading-relaxed mb-4">
          BatchBG removes backgrounds from product photos — for free, with no per-image limits, and without your images ever leaving your device. We built it because every alternative we tried had the same three problems: a credit meter that punished high-volume sellers, a batch cap that turned a 300-SKU catalog into an afternoon of drag-and-drop, and an upload step that shipped unreleased product photos to someone else&apos;s server. When remove.bg closed its standalone service in December 2026, the gap got bigger: sellers who had relied on it needed a place to go that would not meter them again.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          The point of BatchBG is that the boring parts — credits, queues, upload progress bars — should not exist. You drop a folder, you get a ZIP back.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-ink mb-3">How It Works</h2>
        <p className="text-sub leading-relaxed mb-4">
          BatchBG runs an open-source background segmentation model (Silueta, an Apache-2.0-trained derivative of the U²-Net family) directly inside your browser using ONNX Runtime WebAssembly. The first visit downloads the model once (about 42 MB, cached for next time); after that, every image is decoded, segmented, and re-encoded on your own CPU. No server ever sees a pixel, there is no account, and a loaded batch keeps running even with the network switched off.
        </p>
        <p className="text-sub leading-relaxed mb-4">
          That architecture sets honest limits we prefer to state plainly rather than hide behind marketing: a phone will choke on very large folders, the hardest 5% of images (fine fur, transparent glass, low-contrast edges) come out better on server-side ensembles, and there are no generative features — no AI scene backgrounds, no shadow relighting. What it does give you is unlimited volume at zero marginal cost.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-ink mb-3">Who It&apos;s For</h2>
        <p className="text-sub leading-relaxed mb-4">
          BatchBG is built around the way catalog work actually happens: a folder of photos, a platform&apos;s spec sheet, a deadline. Sellers listing on Amazon, eBay, Etsy, Shopify, and Walmart use it to produce pure-white (RGB 255,255,255) or transparent cutouts in bulk with their SKU filenames intact. Agencies handling client catalogs use it because nothing is uploaded to a third party. Anyone prepping app icons, banners, or marketplace images alongside the <a href="/bulk-image-resizer/" className="text-accent hover:underline">bulk resizer</a> and <a href="/batch-image-compressor/" className="text-accent hover:underline">batch compressor</a> gets the same no-upload pipeline end to end.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-ink mb-3">Contact</h2>
        <p className="text-sub leading-relaxed mb-4">
          For product support, privacy questions, or partnerships, use the <a href="/contact/" className="text-accent hover:underline">contact page</a> or email <a href="mailto:support@batchbg.com" className="text-accent hover:underline">support@batchbg.com</a> (privacy matters: <a href="mailto:privacy@batchbg.com" className="text-accent hover:underline">privacy@batchbg.com</a>). We reply to every email within 1–2 business days.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-ink mb-3">Editorial &amp; Testing Standards</h2>
        <p className="text-sub leading-relaxed">
          BatchBG is independently built and maintained by Lumi (GitHub: ti-kiu) for e-commerce sellers, designers, and developers who need fast, private batch image processing. Every guide and platform specification on this site is checked against official marketplace documentation and tested in real desktop browsers before publication. Content is reviewed whenever marketplace rules or our local WebAssembly model pipeline changes.
        </p>
      </section>
    </main>
    </>
  );
}
