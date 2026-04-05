import { PolicyGeneratorForm } from "@/components/PolicyGeneratorForm";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-light/50 to-white py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-foreground leading-tight">
            Free AI Privacy Policy Generator
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-muted max-w-2xl mx-auto">
            Generate a legally-compliant privacy policy for your website or app
            in seconds. Covers GDPR, CCPA, CalOPPA, and more.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-white border border-border rounded-full px-4 py-1.5 text-muted">
              GDPR Compliant
            </span>
            <span className="bg-white border border-border rounded-full px-4 py-1.5 text-muted">
              CCPA Compliant
            </span>
            <span className="bg-white border border-border rounded-full px-4 py-1.5 text-muted">
              No Signup Required
            </span>
            <span className="bg-white border border-border rounded-full px-4 py-1.5 text-muted">
              100% Free
            </span>
          </div>
        </div>
      </section>

      {/* Generator Form */}
      <section id="generator" className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <PolicyGeneratorForm />
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Features */}
      <Features />

      {/* FAQ with Schema Markup */}
      <FAQ />

      {/* SEO Content Section */}
      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
            Why Every Website Needs a Privacy Policy
          </h2>
          <div className="prose prose-lg max-w-none text-muted">
            <p>
              A privacy policy is a legal document that discloses how your
              website or application collects, uses, stores, and protects user
              data. In today&apos;s digital landscape, having a comprehensive
              privacy policy isn&apos;t just best practice — it&apos;s a{" "}
              <strong>legal requirement</strong> in most jurisdictions.
            </p>
            <h3 className="text-xl font-semibold text-foreground mt-6">
              Legal Requirements
            </h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>GDPR (EU)</strong>: Requires clear disclosure of data
                processing activities, legal basis, and user rights. Fines up to
                4% of annual revenue or €20 million.
              </li>
              <li>
                <strong>CCPA/CPRA (California)</strong>: Requires disclosure of
                data categories collected, purpose, and consumer rights. Applies
                to businesses with $25M+ revenue or handling 100K+ consumers.
              </li>
              <li>
                <strong>CalOPPA (California)</strong>: Requires any commercial
                website collecting personal information from California residents
                to post a privacy policy.
              </li>
              <li>
                <strong>PIPEDA (Canada)</strong>: Requires organizations to be
                transparent about their data practices.
              </li>
            </ul>
            <h3 className="text-xl font-semibold text-foreground mt-6">
              Third-Party Requirements
            </h3>
            <p>
              Even if no law specifically requires it for your business, many
              platforms mandate a privacy policy:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Google AdSense and Google Analytics require a privacy policy</li>
              <li>Apple App Store and Google Play Store require one for all apps</li>
              <li>Facebook, Instagram, and other social platforms require it for apps and integrations</li>
              <li>Payment processors like Stripe and PayPal require it</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
