"use client";

import { useState } from "react";

interface FormData {
  websiteName: string;
  websiteUrl: string;
  businessType: string;
  dataCollected: string[];
  cookies: string;
  thirdPartyServices: string[];
  jurisdiction: string[];
  contactEmail: string;
  childrenData: string;
  dataRetention: string;
}

const BUSINESS_TYPES = [
  "Website / Blog",
  "E-commerce Store",
  "SaaS / Web Application",
  "Mobile App",
  "Browser Extension",
  "API / Developer Tool",
  "Other",
];

const DATA_TYPES = [
  "Name",
  "Email address",
  "Phone number",
  "Physical address",
  "Payment information",
  "IP address",
  "Device information",
  "Browser type & version",
  "Usage data & analytics",
  "Cookies & tracking data",
  "Location data",
  "Social media profiles",
  "User-generated content",
  "Photos or media files",
];

const THIRD_PARTY_SERVICES = [
  "Google Analytics",
  "Google AdSense",
  "Facebook Pixel",
  "Stripe",
  "PayPal",
  "Mailchimp / Email service",
  "AWS / Cloud hosting",
  "Cloudflare",
  "Intercom / Chat widget",
  "Social login (Google, Facebook, etc.)",
];

const JURISDICTIONS = [
  "GDPR (European Union)",
  "CCPA / CPRA (California, USA)",
  "CalOPPA (California, USA)",
  "PIPEDA (Canada)",
  "LGPD (Brazil)",
  "Australian Privacy Act",
  "UK GDPR",
];

const initialFormData: FormData = {
  websiteName: "",
  websiteUrl: "",
  businessType: "",
  dataCollected: [],
  cookies: "",
  thirdPartyServices: [],
  jurisdiction: [],
  contactEmail: "",
  childrenData: "no",
  dataRetention: "",
};

export function PolicyGeneratorForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [generatedPolicy, setGeneratedPolicy] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const totalSteps = 4;

  function updateField(field: keyof FormData, value: string | string[]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function toggleArrayItem(field: keyof FormData, item: string) {
    setFormData((prev) => {
      const current = prev[field] as string[];
      const updated = current.includes(item)
        ? current.filter((i) => i !== item)
        : [...current, item];
      return { ...prev, [field]: updated };
    });
  }

  async function handleGenerate() {
    setIsGenerating(true);
    setError("");
    setGeneratedPolicy("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate privacy policy");
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let result = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        result += chunk;
        setGeneratedPolicy(result);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(generatedPolicy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([generatedPolicy], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `privacy-policy-${formData.websiteName || "document"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setFormData(initialFormData);
    setGeneratedPolicy("");
    setError("");
    setStep(1);
  }

  if (generatedPolicy || isGenerating) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Your Privacy Policy</h2>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              disabled={isGenerating}
              className="px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-card disabled:opacity-50 transition-colors"
            >
              Download .md
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-card transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
          <div className="prose max-w-none whitespace-pre-wrap text-sm leading-relaxed">
            {generatedPolicy}
            {isGenerating && (
              <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-0.5" />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-border rounded-xl shadow-sm">
      {/* Progress Bar */}
      <div className="px-6 pt-6">
        <div className="flex items-center justify-between mb-2 text-sm text-muted">
          <span>
            Step {step} of {totalSteps}
          </span>
          <span>{Math.round((step / totalSteps) * 100)}% complete</span>
        </div>
        <div className="h-2 bg-card rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {step === 1 && (
          <StepBasicInfo
            formData={formData}
            updateField={updateField}
          />
        )}
        {step === 2 && (
          <StepDataCollection
            formData={formData}
            toggleArrayItem={toggleArrayItem}
            updateField={updateField}
          />
        )}
        {step === 3 && (
          <StepThirdParty
            formData={formData}
            toggleArrayItem={toggleArrayItem}
          />
        )}
        {step === 4 && (
          <StepCompliance
            formData={formData}
            updateField={updateField}
            toggleArrayItem={toggleArrayItem}
          />
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 1}
            className="px-6 py-2.5 text-sm border border-border rounded-lg hover:bg-card disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          {step < totalSteps ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="px-6 py-2.5 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
            >
              Next Step
            </button>
          ) : (
            <button
              onClick={handleGenerate}
              disabled={!formData.websiteName}
              className="px-8 py-2.5 text-sm bg-secondary text-white rounded-lg hover:bg-secondary/90 disabled:opacity-50 transition-colors font-medium"
            >
              Generate Privacy Policy
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepBasicInfo({
  formData,
  updateField,
}: {
  formData: FormData;
  updateField: (field: keyof FormData, value: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Basic Information</h2>
      <p className="text-sm text-muted mb-6">
        Tell us about your website or application.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Website / App Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.websiteName}
            onChange={(e) => updateField("websiteName", e.target.value)}
            placeholder="e.g., My Awesome App"
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Website URL
          </label>
          <input
            type="url"
            value={formData.websiteUrl}
            onChange={(e) => updateField("websiteUrl", e.target.value)}
            placeholder="e.g., https://example.com"
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Business Type
          </label>
          <select
            value={formData.businessType}
            onChange={(e) => updateField("businessType", e.target.value)}
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm bg-white"
          >
            <option value="">Select your business type</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Contact Email
          </label>
          <input
            type="email"
            value={formData.contactEmail}
            onChange={(e) => updateField("contactEmail", e.target.value)}
            placeholder="e.g., privacy@example.com"
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
          />
        </div>
      </div>
    </div>
  );
}

function StepDataCollection({
  formData,
  toggleArrayItem,
  updateField,
}: {
  formData: FormData;
  toggleArrayItem: (field: keyof FormData, item: string) => void;
  updateField: (field: keyof FormData, value: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Data Collection</h2>
      <p className="text-sm text-muted mb-6">
        What personal data does your website or app collect?
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-3">
            Types of Data Collected
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DATA_TYPES.map((type) => (
              <label
                key={type}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer text-sm transition-colors ${
                  (formData.dataCollected as string[]).includes(type)
                    ? "border-primary bg-primary-light/50 text-primary-dark"
                    : "border-border hover:bg-card"
                }`}
              >
                <input
                  type="checkbox"
                  checked={(formData.dataCollected as string[]).includes(type)}
                  onChange={() => toggleArrayItem("dataCollected", type)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 border rounded flex items-center justify-center flex-shrink-0 ${
                    (formData.dataCollected as string[]).includes(type)
                      ? "bg-primary border-primary"
                      : "border-border"
                  }`}
                >
                  {(formData.dataCollected as string[]).includes(type) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </span>
                {type}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Do you use cookies?
          </label>
          <select
            value={formData.cookies}
            onChange={(e) => updateField("cookies", e.target.value)}
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm bg-white"
          >
            <option value="">Select an option</option>
            <option value="essential">Essential cookies only</option>
            <option value="analytics">Essential + Analytics cookies</option>
            <option value="all">
              Essential + Analytics + Advertising cookies
            </option>
            <option value="none">No cookies</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Do you collect data from children under 13?
          </label>
          <select
            value={formData.childrenData}
            onChange={(e) => updateField("childrenData", e.target.value)}
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm bg-white"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function StepThirdParty({
  formData,
  toggleArrayItem,
}: {
  formData: FormData;
  toggleArrayItem: (field: keyof FormData, item: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Third-Party Services</h2>
      <p className="text-sm text-muted mb-6">
        Which third-party services does your website integrate with?
      </p>
      <div>
        <label className="block text-sm font-medium mb-3">
          Select all that apply
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {THIRD_PARTY_SERVICES.map((service) => (
            <label
              key={service}
              className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer text-sm transition-colors ${
                (formData.thirdPartyServices as string[]).includes(service)
                  ? "border-primary bg-primary-light/50 text-primary-dark"
                  : "border-border hover:bg-card"
              }`}
            >
              <input
                type="checkbox"
                checked={(formData.thirdPartyServices as string[]).includes(
                  service
                )}
                onChange={() => toggleArrayItem("thirdPartyServices", service)}
                className="sr-only"
              />
              <span
                className={`w-4 h-4 border rounded flex items-center justify-center flex-shrink-0 ${
                  (formData.thirdPartyServices as string[]).includes(service)
                    ? "bg-primary border-primary"
                    : "border-border"
                }`}
              >
                {(formData.thirdPartyServices as string[]).includes(
                  service
                ) && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              {service}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepCompliance({
  formData,
  updateField,
  toggleArrayItem,
}: {
  formData: FormData;
  updateField: (field: keyof FormData, value: string) => void;
  toggleArrayItem: (field: keyof FormData, item: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Compliance & Legal</h2>
      <p className="text-sm text-muted mb-6">
        Which privacy regulations apply to your business?
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-3">
            Applicable Regulations
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {JURISDICTIONS.map((j) => (
              <label
                key={j}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer text-sm transition-colors ${
                  (formData.jurisdiction as string[]).includes(j)
                    ? "border-primary bg-primary-light/50 text-primary-dark"
                    : "border-border hover:bg-card"
                }`}
              >
                <input
                  type="checkbox"
                  checked={(formData.jurisdiction as string[]).includes(j)}
                  onChange={() => toggleArrayItem("jurisdiction", j)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 border rounded flex items-center justify-center flex-shrink-0 ${
                    (formData.jurisdiction as string[]).includes(j)
                      ? "bg-primary border-primary"
                      : "border-border"
                  }`}
                >
                  {(formData.jurisdiction as string[]).includes(j) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </span>
                {j}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Data Retention Period
          </label>
          <select
            value={formData.dataRetention}
            onChange={(e) => updateField("dataRetention", e.target.value)}
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm bg-white"
          >
            <option value="">Select retention period</option>
            <option value="until_purpose">
              Until purpose is fulfilled
            </option>
            <option value="30_days">30 days</option>
            <option value="1_year">1 year</option>
            <option value="2_years">2 years</option>
            <option value="indefinite">As long as necessary</option>
          </select>
        </div>
      </div>
    </div>
  );
}
