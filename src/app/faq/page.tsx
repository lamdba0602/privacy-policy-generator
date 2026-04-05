import type { Metadata } from "next";
import { FAQ } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ - Privacy Policy Generator Questions & Answers",
  description:
    "Frequently asked questions about our free AI privacy policy generator. Learn about GDPR, CCPA compliance, legal validity, and more.",
};

export default function FAQPage() {
  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-center text-muted mb-10">
          Everything you need to know about our privacy policy generator and
          privacy compliance.
        </p>
        <FAQ />

        {/* Additional SEO content */}
        <div className="mt-16 prose prose-lg max-w-none text-muted">
          <h2 className="text-2xl font-semibold text-foreground">
            Understanding Privacy Policies
          </h2>
          <p>
            A privacy policy is a statement or legal document that discloses
            how a party collects, uses, manages, and discloses a
            customer&apos;s or client&apos;s data. It is a legal requirement
            under many jurisdictions worldwide, including the European Union
            (GDPR), California (CCPA/CPRA), Canada (PIPEDA), and Brazil
            (LGPD).
          </p>

          <h3 className="text-xl font-semibold text-foreground">
            When Do You Need a Privacy Policy?
          </h3>
          <p>You need a privacy policy if your website or app:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Collects any personal information from users</li>
            <li>Uses cookies or tracking technologies</li>
            <li>Uses analytics tools like Google Analytics</li>
            <li>Displays advertisements (Google AdSense, etc.)</li>
            <li>Processes payments</li>
            <li>Has contact forms or email sign-up forms</li>
            <li>Uses social media integrations</li>
            <li>Is listed on the Apple App Store or Google Play Store</li>
          </ul>

          <h3 className="text-xl font-semibold text-foreground">
            What Should a Privacy Policy Include?
          </h3>
          <p>A comprehensive privacy policy should include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>What personal data you collect</li>
            <li>How you collect data (directly, automatically, third parties)</li>
            <li>Why you collect and process data (legal basis)</li>
            <li>How you use the collected data</li>
            <li>Who you share data with (third parties, service providers)</li>
            <li>How you protect and secure user data</li>
            <li>How long you retain data</li>
            <li>User rights (access, deletion, portability, etc.)</li>
            <li>Cookie policy</li>
            <li>Children&apos;s privacy provisions (if applicable)</li>
            <li>International data transfer policies</li>
            <li>How users can contact you</li>
            <li>How you notify users of policy changes</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
