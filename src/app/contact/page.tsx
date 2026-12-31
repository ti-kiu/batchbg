import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Contact BatchBG — Support, Privacy & Partnerships",
  description: "Email BatchBG for product support, privacy questions, or partnership inquiries. We reply to every email within 1–2 business days.",
  alternates: { canonical: "https://batchbg.com/contact/" },
};

function PlainEmail({ email }: { email: string }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off-->${email}<!--/email_off-->`,
      }}
    />
  );
}

export default function Contact() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", url: "https://batchbg.com/contact/" }]} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading font-bold text-3xl text-ink mb-6">Contact BatchBG</h1>
        <p className="text-sub leading-relaxed mb-4">
          For product support and partnership inquiries, email <PlainEmail email="support@batchbg.com" />. For privacy questions, email <PlainEmail email="privacy@batchbg.com" />.
        </p>
        <p className="text-sub leading-relaxed">
          We reply to every email within 1–2 business days.
        </p>

        <h2 className="font-heading font-bold text-2xl text-ink mt-10 mb-4">What You Can Reach Out About</h2>
        <ul className="list-disc pl-6 space-y-3 text-sub leading-relaxed mb-6">
          <li>
            <strong>Bug reports &amp; browser issues</strong>: Tell us your browser version, operating system, image format, and batch size so we can reproduce the issue.
          </li>
          <li>
            <strong>Feature &amp; format requests</strong>: Let us know which marketplace specs, aspect ratios, or export options would help your workflow.
          </li>
          <li>
            <strong>Privacy &amp; data inquiries</strong>: For questions about analytics, advertising cookies, or rights requests, email <PlainEmail email="privacy@batchbg.com" /> with &ldquo;Privacy Request&rdquo; in the subject line.
          </li>
          <li>
            <strong>Partnerships &amp; press</strong>: Reach <PlainEmail email="support@batchbg.com" /> for tool integrations or media inquiries.
          </li>
        </ul>
        <p className="text-sub leading-relaxed">
          We reply to every email within 1–2 business days. Please do not attach sensitive personal documents; all image processing happens locally on your device.
        </p>
      </main>
    </>
  );
}
