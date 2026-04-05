import Script from "next/script";

const faqs = [
  {
    question: "Is this privacy policy generator really free?",
    answer:
      "Yes, our basic privacy policy generator is 100% free. You can generate, copy, and download your privacy policy without any charges or creating an account.",
  },
  {
    question: "Is the generated privacy policy legally valid?",
    answer:
      "Our AI generates comprehensive privacy policies based on current regulations including GDPR, CCPA, and CalOPPA. However, this tool is for informational purposes and does not constitute legal advice. We recommend having a qualified attorney review your policy for your specific legal needs.",
  },
  {
    question: "What regulations does the privacy policy cover?",
    answer:
      "Our generator supports GDPR (European Union), CCPA/CPRA (California), CalOPPA (California), PIPEDA (Canada), LGPD (Brazil), UK GDPR, and the Australian Privacy Act. You can select which regulations apply to your business.",
  },
  {
    question: "Do I need a privacy policy for my website?",
    answer:
      "Yes, in most cases. If your website collects any personal data (including through cookies, analytics, or contact forms), you likely need a privacy policy. Laws like GDPR and CCPA require it, and platforms like Google, Apple, and Facebook mandate it for any apps or integrations.",
  },
  {
    question: "Can I edit the generated privacy policy?",
    answer:
      "Absolutely. The generated policy is provided in Markdown format, which you can freely edit to match your specific needs. We recommend reviewing and customizing it before adding it to your website.",
  },
  {
    question: "How often should I update my privacy policy?",
    answer:
      "You should update your privacy policy whenever you change how you collect, use, or share personal data, when you add new third-party services, or when new privacy regulations take effect. We recommend reviewing it at least annually.",
  },
  {
    question: "What's the difference between a privacy policy and terms of service?",
    answer:
      "A privacy policy explains how you handle user data (collection, use, storage, sharing). Terms of service outline the rules for using your website or app (acceptable use, liability, intellectual property). Most websites need both documents.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function FAQ() {
  return (
    <section className="py-12 sm:py-16">
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-border rounded-lg"
            >
              <summary className="px-6 py-4 cursor-pointer text-sm font-medium flex items-center justify-between hover:bg-card transition-colors rounded-lg">
                {faq.question}
                <svg
                  className="w-5 h-5 text-muted flex-shrink-0 ml-4 group-open:rotate-180 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="px-6 pb-4 text-sm text-muted">{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
