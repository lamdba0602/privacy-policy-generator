import { NextRequest } from "next/server";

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

export async function POST(request: NextRequest) {
  try {
    const data: FormData = await request.json();

    if (!data.websiteName) {
      return Response.json(
        { error: "Website name is required" },
        { status: 400 }
      );
    }

    const policy = generatePolicy(data);

    // Stream the response for a nice typing effect
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const chunks = policy.split("\n");
        for (const chunk of chunks) {
          controller.enqueue(encoder.encode(chunk + "\n"));
          await new Promise((r) => setTimeout(r, 15));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch {
    return Response.json(
      { error: "Failed to generate privacy policy" },
      { status: 500 }
    );
  }
}

function generatePolicy(data: FormData): string {
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const name = data.websiteName;
  const url = data.websiteUrl || "[Your Website URL]";
  const email = data.contactEmail || "[Your Contact Email]";
  const hasGDPR = data.jurisdiction.some((j) => j.includes("GDPR"));
  const hasCCPA = data.jurisdiction.some((j) => j.includes("CCPA"));
  const hasCalOPPA = data.jurisdiction.some((j) => j.includes("CalOPPA"));
  const hasPIPEDA = data.jurisdiction.some((j) => j.includes("PIPEDA"));
  const hasLGPD = data.jurisdiction.some((j) => j.includes("LGPD"));
  const hasChildren = data.childrenData === "yes";
  const hasCookies = data.cookies && data.cookies !== "none";
  const hasAnalytics = data.thirdPartyServices.some((s) =>
    s.includes("Analytics")
  );
  const hasAdSense = data.thirdPartyServices.some((s) =>
    s.includes("AdSense")
  );
  const hasFBPixel = data.thirdPartyServices.some((s) =>
    s.includes("Facebook")
  );
  const hasStripe = data.thirdPartyServices.some((s) => s.includes("Stripe"));
  const hasPayPal = data.thirdPartyServices.some((s) => s.includes("PayPal"));
  const hasMailchimp = data.thirdPartyServices.some((s) =>
    s.includes("Mailchimp")
  );
  const hasCloudflare = data.thirdPartyServices.some((s) =>
    s.includes("Cloudflare")
  );
  const hasSocialLogin = data.thirdPartyServices.some((s) =>
    s.includes("Social login")
  );

  const retentionText =
    {
      until_purpose: "as long as necessary to fulfill the purposes outlined in this policy",
      "30_days": "for 30 days after the purpose has been fulfilled",
      "1_year": "for up to one (1) year",
      "2_years": "for up to two (2) years",
      indefinite: "as long as necessary for our legitimate business purposes",
    }[data.dataRetention] ||
    "as long as necessary to fulfill the purposes outlined in this policy";

  let policy = `# Privacy Policy for ${name}

**Last Updated:** ${date}

**Effective Date:** ${date}

## Introduction

Welcome to ${name}. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website${data.websiteUrl ? ` at ${url}` : ""} (the "Service").

Please read this privacy policy carefully. By using the Service, you agree to the collection and use of information in accordance with this policy. If you do not agree with the terms of this privacy policy, please do not access the Service.

## Information We Collect

`;

  if (data.dataCollected.length > 0) {
    policy += `### Personal Data

When you use our Service, we may collect the following types of personal information:

`;
    for (const item of data.dataCollected) {
      policy += `- **${item}**\n`;
    }
    policy += "\n";
  }

  policy += `### Automatically Collected Information

When you access our Service, we may automatically collect certain information, including:

- Your IP address
- Browser type and version
- Operating system
- Referring URLs
- Pages visited and time spent on those pages
- Date and time of your visit
- Other diagnostic data

`;

  // Cookies section
  if (hasCookies) {
    policy += `## Cookies and Tracking Technologies

We use cookies and similar tracking technologies to monitor activity on our Service and store certain information. Cookies are files with a small amount of data that may include an anonymous unique identifier.

### Types of Cookies We Use

`;
    policy += `- **Essential Cookies:** These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website.\n`;

    if (data.cookies === "analytics" || data.cookies === "all") {
      policy += `- **Analytics Cookies:** These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our Service.\n`;
    }

    if (data.cookies === "all") {
      policy += `- **Advertising Cookies:** These cookies are used to deliver advertisements that are relevant to you. They also help limit the number of times you see an advertisement and measure the effectiveness of advertising campaigns.\n`;
    }

    policy += `
You can set your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some parts of our Service may not function properly.

`;
  }

  // How we use data
  policy += `## How We Use Your Information

We use the information we collect for the following purposes:

- To provide, maintain, and improve our Service
- To notify you about changes to our Service
- To provide customer support
- To gather analysis or valuable information to improve our Service
- To monitor the usage of our Service
- To detect, prevent, and address technical issues
`;

  if (hasMailchimp) {
    policy += `- To send you newsletters and marketing communications (with your consent)\n`;
  }

  if (hasAdSense) {
    policy += `- To display personalized advertisements\n`;
  }

  policy += "\n";

  // Third-party services
  if (data.thirdPartyServices.length > 0) {
    policy += `## Third-Party Services

We may employ third-party companies and individuals to facilitate our Service. These third parties have access to your personal data only to perform tasks on our behalf and are obligated not to disclose or use it for any other purpose.

`;

    if (hasAnalytics) {
      policy += `### Google Analytics

We use Google Analytics to monitor and analyze the use of our Service. Google Analytics is a web analytics service that tracks and reports website traffic. Google uses the data collected to track and monitor the use of our Service. This data is shared with other Google services. For more information on Google's privacy practices, please visit: https://policies.google.com/privacy

`;
    }

    if (hasAdSense) {
      policy += `### Google AdSense

We use Google AdSense to display advertisements on our Service. Google AdSense uses cookies to serve ads based on your prior visits to our website or other websites. You may opt out of personalized advertising by visiting Google's Ads Settings at: https://www.google.com/settings/ads

`;
    }

    if (hasFBPixel) {
      policy += `### Facebook Pixel

We use Facebook Pixel to track conversions from Facebook ads, optimize ads, build targeted audiences for future ads, and remarket to people who have already taken some kind of action on our website. For more information, visit: https://www.facebook.com/policy.php

`;
    }

    if (hasStripe) {
      policy += `### Stripe

We use Stripe as our payment processor. Stripe collects and processes payment information on our behalf. Stripe's privacy policy can be found at: https://stripe.com/privacy

`;
    }

    if (hasPayPal) {
      policy += `### PayPal

We use PayPal as a payment option. PayPal's privacy policy can be found at: https://www.paypal.com/webapps/mpp/ua/privacy-full

`;
    }

    if (hasCloudflare) {
      policy += `### Cloudflare

We use Cloudflare for content delivery, DNS, and security services. Cloudflare may collect certain information about visitors. Cloudflare's privacy policy can be found at: https://www.cloudflare.com/privacypolicy/

`;
    }

    if (hasSocialLogin) {
      policy += `### Social Login

We offer the option to log in using third-party social media accounts (such as Google or Facebook). When you choose to log in this way, we may receive certain profile information from the social media provider. The information we receive may vary by provider but typically includes your name, email address, and profile picture.

`;
    }
  }

  // Data sharing
  policy += `## Disclosure of Your Information

We may share your personal information in the following situations:

- **With Service Providers:** To monitor and analyze the use of our Service, for payment processing, and to contact you.
- **For Business Transfers:** In connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business.
- **With Your Consent:** We may disclose your personal information for any other purpose with your consent.
- **Legal Requirements:** We may disclose your information if required to do so by law or in response to valid requests by public authorities.

`;

  // Data security
  policy += `## Data Security

The security of your personal data is important to us, but no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.

`;

  // Data retention
  policy += `## Data Retention

We will retain your personal data ${retentionText}. We will also retain and use your personal data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.

`;

  // Children's privacy
  if (hasChildren) {
    policy += `## Children's Privacy

Our Service is accessible to children under the age of 13. We take the protection of children's privacy seriously. We collect limited personal information from children only with verifiable parental consent, in compliance with the Children's Online Privacy Protection Act (COPPA). Parents or guardians can review, delete, or refuse further collection of their child's information by contacting us.

`;
  } else {
    policy += `## Children's Privacy

Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us. If we become aware that we have collected personal data from children without verification of parental consent, we take steps to remove that information from our servers.

`;
  }

  // GDPR section
  if (hasGDPR) {
    policy += `## Your Rights Under GDPR

If you are a resident of the European Economic Area (EEA), you have certain data protection rights under the General Data Protection Regulation (GDPR). We aim to take reasonable steps to allow you to correct, amend, delete, or limit the use of your personal data.

You have the following rights:

- **Right of Access:** You have the right to request copies of your personal data.
- **Right to Rectification:** You have the right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.
- **Right to Erasure:** You have the right to request that we erase your personal data, under certain conditions.
- **Right to Restrict Processing:** You have the right to request that we restrict the processing of your personal data, under certain conditions.
- **Right to Data Portability:** You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.
- **Right to Object:** You have the right to object to our processing of your personal data, under certain conditions.
- **Right to Withdraw Consent:** If we are relying on your consent to process your personal data, you have the right to withdraw your consent at any time.

**Legal Basis for Processing:** We process your personal data on the following legal bases:
- Your consent
- Performance of a contract
- Our legitimate business interests
- Compliance with legal obligations

To exercise any of these rights, please contact us at ${email}. We will respond to your request within 30 days.

`;
  }

  // CCPA section
  if (hasCCPA) {
    policy += `## Your Rights Under CCPA

If you are a California resident, the California Consumer Privacy Act (CCPA) provides you with specific rights regarding your personal information.

### Your Rights

- **Right to Know:** You have the right to request that we disclose what personal information we collect, use, disclose, and sell.
- **Right to Delete:** You have the right to request the deletion of your personal information, subject to certain exceptions.
- **Right to Opt-Out:** You have the right to opt-out of the sale of your personal information. We do not sell personal information.
- **Right to Non-Discrimination:** We will not discriminate against you for exercising any of your CCPA rights.

### Categories of Personal Information Collected

In the past 12 months, we have collected the following categories of personal information:

${data.dataCollected.map((d) => `- ${d}`).join("\n")}

To exercise your rights under the CCPA, please contact us at ${email}. We will verify your identity before fulfilling your request and respond within 45 days.

`;
  }

  // CalOPPA section
  if (hasCalOPPA) {
    policy += `## CalOPPA Compliance

In accordance with the California Online Privacy Protection Act (CalOPPA), we agree to the following:

- Users can visit our website anonymously.
- Our privacy policy link includes the word "Privacy" and can be easily found on our home page.
- Users will be notified of any privacy policy changes on our privacy policy page.
- Users can change their personal information by contacting us at ${email}.

### Do Not Track Signals

We honor Do Not Track signals and do not track, plant cookies, or use advertising when a Do Not Track (DNT) browser mechanism is in place.

`;
  }

  // PIPEDA section
  if (hasPIPEDA) {
    policy += `## PIPEDA Compliance

In accordance with the Personal Information Protection and Electronic Documents Act (PIPEDA), we are committed to protecting your personal information. You have the right to:

- Access your personal information held by us
- Challenge the accuracy and completeness of your information
- Have your information amended as appropriate
- Withdraw consent to the collection, use, or disclosure of your personal information

To exercise these rights, please contact us at ${email}.

`;
  }

  // LGPD section
  if (hasLGPD) {
    policy += `## LGPD Compliance

If you are located in Brazil, the Lei Geral de Proteção de Dados (LGPD) grants you certain rights regarding your personal data, including:

- Confirmation of data processing
- Access to your data
- Correction of incomplete, inaccurate, or outdated data
- Anonymization, blocking, or deletion of unnecessary data
- Data portability
- Information about shared data
- Revocation of consent

To exercise these rights, please contact us at ${email}.

`;
  }

  // International transfers
  if (hasGDPR || hasPIPEDA || hasLGPD) {
    policy += `## International Data Transfers

Your information may be transferred to — and maintained on — computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ from those in your jurisdiction.

If you are located outside the United States and choose to provide information to us, please note that we transfer the data, including personal data, to the United States and process it there. Your consent to this privacy policy followed by your submission of such information represents your agreement to that transfer.

`;
  }

  // Links to other sites
  policy += `## Links to Other Websites

Our Service may contain links to other websites that are not operated by us. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites or services. We strongly advise you to review the privacy policy of every site you visit.

`;

  // Changes to policy
  policy += `## Changes to This Privacy Policy

We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last Updated" date at the top.

You are advised to review this privacy policy periodically for any changes. Changes to this privacy policy are effective when they are posted on this page.

`;

  // Contact
  policy += `## Contact Us

If you have any questions about this privacy policy, please contact us:

- **Email:** ${email}${data.websiteUrl ? `\n- **Website:** ${url}` : ""}

---

*This privacy policy was generated by PrivacyPolicyAI and is provided for informational purposes only. It does not constitute legal advice. Please consult with a qualified attorney for your specific legal needs.*
`;

  return policy;
}
