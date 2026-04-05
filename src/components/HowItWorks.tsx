export function HowItWorks() {
  const steps = [
    {
      num: "1",
      title: "Answer Questions",
      description:
        "Tell us about your website, what data you collect, and which regulations apply to you.",
    },
    {
      num: "2",
      title: "AI Generates Policy",
      description:
        "Our AI creates a comprehensive privacy policy tailored to your specific business needs.",
    },
    {
      num: "3",
      title: "Copy & Use",
      description:
        "Copy the generated policy or download it. Add it to your website and you're legally covered.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
