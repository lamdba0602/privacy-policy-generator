import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Free AI Privacy Policy Generator | GDPR & CCPA Compliant",
    template: "%s | PrivacyPolicyAI",
  },
  description:
    "Generate a free, legally-compliant privacy policy for your website or app in seconds. AI-powered generator covers GDPR, CCPA, CalOPPA, and more. No signup required.",
  keywords: [
    "privacy policy generator",
    "free privacy policy generator",
    "AI privacy policy generator",
    "GDPR privacy policy template",
    "CCPA compliant privacy policy",
    "cookie policy generator",
    "terms of service generator",
    "privacy policy for website",
    "privacy policy for app",
  ],
  openGraph: {
    title: "Free AI Privacy Policy Generator | GDPR & CCPA Compliant",
    description:
      "Generate a legally-compliant privacy policy for your website or app in seconds using AI. Covers GDPR, CCPA, and more.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Privacy Policy Generator",
    description:
      "AI-powered privacy policy generator. GDPR & CCPA compliant. Free, no signup.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <svg
            className="w-8 h-8 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <span className="text-xl font-bold text-foreground">
            PrivacyPolicyAI
          </span>
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-muted">
          <a href="/" className="hover:text-foreground transition-colors">
            Generator
          </a>
          <a href="/about" className="hover:text-foreground transition-colors">
            About
          </a>
          <a href="/faq" className="hover:text-foreground transition-colors">
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm text-muted">
          <div>
            <h3 className="font-semibold text-foreground mb-3">
              PrivacyPolicyAI
            </h3>
            <p>
              Free AI-powered privacy policy generator. Generate
              legally-compliant documents in seconds.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3">Generators</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:text-foreground transition-colors">
                  Privacy Policy Generator
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service"
                  className="hover:text-foreground transition-colors"
                >
                  Terms of Service Generator
                </a>
              </li>
              <li>
                <a
                  href="/cookie-policy"
                  className="hover:text-foreground transition-colors"
                >
                  Cookie Policy Generator
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/faq"
                  className="hover:text-foreground transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-foreground transition-colors"
                >
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-xs text-muted text-center">
          <p>
            Disclaimer: This tool generates privacy policies using AI for
            informational purposes only. It does not constitute legal advice.
            Consult a qualified attorney for your specific needs.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} PrivacyPolicyAI. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
