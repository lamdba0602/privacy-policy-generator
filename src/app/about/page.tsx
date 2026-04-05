import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Free AI Privacy Policy Generator",
  description:
    "Learn about PrivacyPolicyAI, the free AI-powered privacy policy generator that helps website owners create GDPR and CCPA compliant privacy policies.",
};

export default function AboutPage() {
  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6">
          About PrivacyPolicyAI
        </h1>
        <div className="prose prose-lg max-w-none text-muted space-y-6">
          <p>
            PrivacyPolicyAI is a free, AI-powered tool that helps website
            owners, app developers, and businesses generate comprehensive
            privacy policies in seconds.
          </p>

          <h2 className="text-2xl font-semibold text-foreground">
            Why We Built This
          </h2>
          <p>
            Every website and app that collects user data needs a privacy
            policy. With regulations like GDPR, CCPA, CalOPPA, and PIPEDA,
            creating a legally-compliant privacy policy can be confusing and
            expensive — especially for small businesses, indie developers, and
            startups.
          </p>
          <p>
            We built PrivacyPolicyAI to make this process simple, fast, and
            free. Our AI understands the nuances of different privacy
            regulations and generates tailored policies based on your specific
            business needs.
          </p>

          <h2 className="text-2xl font-semibold text-foreground">
            How It Works
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Answer simple questions</strong> about your website, the
              data you collect, and which regulations apply to your business.
            </li>
            <li>
              <strong>Our AI generates</strong> a comprehensive privacy policy
              tailored to your specific needs, covering all relevant regulations.
            </li>
            <li>
              <strong>Copy or download</strong> your privacy policy in Markdown
              format and add it to your website.
            </li>
          </ol>

          <h2 className="text-2xl font-semibold text-foreground">
            Regulations Covered
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>GDPR</strong> — General Data Protection Regulation
              (European Union)
            </li>
            <li>
              <strong>CCPA / CPRA</strong> — California Consumer Privacy Act /
              California Privacy Rights Act
            </li>
            <li>
              <strong>CalOPPA</strong> — California Online Privacy Protection
              Act
            </li>
            <li>
              <strong>PIPEDA</strong> — Personal Information Protection and
              Electronic Documents Act (Canada)
            </li>
            <li>
              <strong>LGPD</strong> — Lei Geral de Proteção de Dados (Brazil)
            </li>
            <li>
              <strong>UK GDPR</strong> — United Kingdom General Data Protection
              Regulation
            </li>
            <li>
              <strong>Australian Privacy Act</strong>
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground">
            Important Disclaimer
          </h2>
          <p>
            PrivacyPolicyAI generates privacy policies for informational
            purposes only. The generated documents do not constitute legal
            advice. We strongly recommend consulting with a qualified attorney
            to ensure your privacy policy meets all applicable legal
            requirements for your specific situation.
          </p>
        </div>
      </div>
    </section>
  );
}
