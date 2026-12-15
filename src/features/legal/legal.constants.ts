import type { PolicyDocumentContent } from "@/features/legal/types/legal.types";

const LAST_UPDATED = "December 15, 2026";
const EFFECTIVE_DATE = "December 15, 2026";
const VERSION = "1.0";

export const LEGAL_CONTACT_EMAIL = "support@studentmarketforum.app";

export const PRIVACY_POLICY: PolicyDocumentContent = {
  route: "/privacy",
  title: "Privacy Policy",
  eyebrow: "Privacy",
  summary:
    "How Student Market Forum collects, uses, stores, and protects personal information when you browse, publish listings, or interact with other members.",
  effectiveDate: EFFECTIVE_DATE,
  lastUpdated: LAST_UPDATED,
  version: VERSION,
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        {
          type: "paragraph",
          text: "Student Market Forum is a campus marketplace that lets students publish listings and contact each other directly. This Privacy Policy explains what information we collect, why we collect it, how it is used, and the choices available to you. It applies to the website, progressive web app, and related services.",
        },
        {
          type: "paragraph",
          text: "By using the marketplace, you acknowledge the practices described in this policy. If you do not agree, please do not create an account or use the service.",
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      blocks: [
        {
          type: "paragraph",
          text: "We collect information you provide directly, information generated when you publish listings, and limited technical information needed to operate and secure the service.",
        },
        {
          type: "list",
          items: [
            "Account information: your email address, authentication identifiers, and account status.",
            "Profile information: display name, institution, preferred contact type, preferred contact detail, and optional avatar URL.",
            "Listing information: title, description, price, category, condition, campus location label, contact method, photos, and listing status.",
            "Report and moderation information: reports you submit, report details, and moderation actions taken by administrators.",
            "Technical information: basic device, browser, and session data required to deliver the app, protect accounts, and diagnose errors.",
          ],
        },
      ],
    },
    {
      id: "how-we-use-information",
      title: "How we use information",
      blocks: [
        {
          type: "list",
          items: [
            "Provide, operate, and maintain your account and the marketplace.",
            "Display your public profile and published listings to other users.",
            "Enable buyers and sellers to contact each other using the details published on a listing.",
            "Review reports, moderate content, and enforce our community rules.",
            "Protect the security and integrity of the service and prevent abuse.",
            "Respond to support requests and communicate service-related updates.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "No sale of personal information",
          text: "We do not sell your personal information, and we do not use your listing or profile content for third-party advertising.",
        },
      ],
    },
    {
      id: "public-information",
      title: "Public listings and profiles",
      blocks: [
        {
          type: "paragraph",
          text: "Your display name, institution, public profile page, and active listings are visible to visitors and may be indexed by search engines. Any contact detail you add to a listing is published publicly so buyers can reach you.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Publish contact details carefully",
          text: "Only include a phone number, email address, or other contact method that you are comfortable sharing publicly. You choose the contact detail for each listing and can edit or remove it at any time.",
        },
      ],
    },
    {
      id: "sharing-and-disclosure",
      title: "How we share information",
      blocks: [
        {
          type: "paragraph",
          text: "We only share information in the following circumstances:",
        },
        {
          type: "list",
          items: [
            "With other users, as needed to show listings, public profiles, and published contact details.",
            "With service providers that host authentication, database, storage, and delivery infrastructure, such as Firebase and Google Cloud.",
            "When required by law, regulation, legal process, or to protect the rights, safety, and security of users or the public.",
            "With administrators and moderators who review reports and manage the marketplace.",
          ],
        },
      ],
    },
    {
      id: "storage-and-security",
      title: "Data storage and security",
      blocks: [
        {
          type: "paragraph",
          text: "Data is stored on managed cloud infrastructure. We use role-based access controls, authenticated database and storage rules, and server-side checks to limit access to account, listing, and moderation data.",
        },
        {
          type: "paragraph",
          text: "No method of transmission or storage is completely secure. While we work to protect your information, we cannot guarantee absolute security.",
        },
      ],
    },
    {
      id: "retention-and-deletion",
      title: "Retention and deletion",
      blocks: [
        {
          type: "paragraph",
          text: "We keep account and profile information for as long as your account is active. Listings remain available until you delete them or a moderator removes them. Some records, such as report and moderation history, may be retained for integrity, audit, and abuse-prevention purposes after a listing is removed.",
        },
        {
          type: "paragraph",
          text: "You can delete listings from your seller workspace at any time. To request deletion of your account or personal information, contact us using the details below.",
        },
      ],
    },
    {
      id: "your-choices-and-rights",
      title: "Your choices and rights",
      blocks: [
        {
          type: "list",
          items: [
            "Update your display name, institution, and contact preferences from your profile settings.",
            "Edit or delete any listing you own from your seller workspace.",
            "Choose which contact detail appears on each listing.",
            "Request access to, correction of, or deletion of your personal information.",
            "Ask questions about how your information is processed.",
          ],
        },
      ],
    },
    {
      id: "cookies-and-similar-technologies",
      title: "Cookies and similar technologies",
      blocks: [
        {
          type: "paragraph",
          text: "We use essential browser storage to keep you signed in, protect your session, and cache app assets for offline-ready performance. See our [Cookie Policy](/cookies) for more detail.",
        },
      ],
    },
    {
      id: "eligibility",
      title: "Eligibility",
      blocks: [
        {
          type: "paragraph",
          text: "The marketplace is intended for students and members of participating campus communities. It is not directed to children under the age required to consent to digital services in their jurisdiction.",
        },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this policy as the marketplace evolves. When we make material changes, we will update the effective date and version shown on this page. Continued use of the service after changes take effect means you accept the revised policy.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      blocks: [
        {
          type: "paragraph",
          text: `If you have questions or requests about privacy, contact us at ${LEGAL_CONTACT_EMAIL}. We aim to respond within a reasonable time.`,
        },
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: PolicyDocumentContent = {
  route: "/terms",
  title: "Terms of Service",
  eyebrow: "Terms",
  summary:
    "The rules that govern your use of Student Market Forum, including account responsibilities, listing standards, and the limits of our role as a campus listing board.",
  effectiveDate: EFFECTIVE_DATE,
  lastUpdated: LAST_UPDATED,
  version: VERSION,
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of these terms",
      blocks: [
        {
          type: "paragraph",
          text: "By accessing or using Student Market Forum, creating an account, publishing a listing, or submitting a report, you agree to these Terms of Service, our [Privacy Policy](/privacy), our [Cookie Policy](/cookies), and our [Acceptable Use Policy](/acceptable-use).",
        },
        {
          type: "paragraph",
          text: "If you use the marketplace on behalf of a campus organization, you confirm that you have authority to agree to these terms on its behalf.",
        },
      ],
    },
    {
      id: "eligibility-and-accounts",
      title: "Eligibility and accounts",
      blocks: [
        {
          type: "list",
          items: [
            "You must provide accurate account information and keep it up to date.",
            "You are responsible for maintaining the confidentiality of your login credentials.",
            "You are responsible for all activity that occurs under your account.",
            "You must notify us promptly if you believe your account has been compromised.",
            "You may not create accounts for other people, impersonate someone else, or share access to your account.",
          ],
        },
      ],
    },
    {
      id: "marketplace-role",
      title: "Our role in the marketplace",
      blocks: [
        {
          type: "paragraph",
          text: "Student Market Forum is a listing board that connects buyers and sellers. We do not participate in transactions, process payments, provide escrow services, verify item ownership, or handle delivery.",
        },
        {
          type: "paragraph",
          text: "All negotiations, payments, inspections, and handovers happen directly between the buyer and the seller. We are not a party to any agreement between users and are not responsible for the quality, safety, legality, or availability of any listed item.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Meet safely and inspect before paying",
          text: "Always meet in a public campus location, inspect items before paying, and never send advance payments. Review our Trust & safety guidance before arranging an exchange.",
        },
      ],
    },
    {
      id: "listings-and-content",
      title: "Listings and content",
      blocks: [
        {
          type: "list",
          items: [
            "You may only publish listings for items you own or are authorized to sell.",
            "Listing details, including price, condition, location, and photos, must be accurate and not misleading.",
            "You must have the right to use any photos or text you upload.",
            "You are responsible for keeping listing status, pricing, and contact details current.",
            "We may remove, hide, or restrict listings that violate these terms or our policies.",
          ],
        },
      ],
    },
    {
      id: "transactions-and-meetups",
      title: "Transactions and meetups",
      blocks: [
        {
          type: "paragraph",
          text: "Buyers and sellers are solely responsible for their exchanges. We do not guarantee that a buyer will pay or that a seller will complete a handover. We encourage both parties to follow the safety checklist published on our Trust & safety page.",
        },
        {
          type: "paragraph",
          text: "Do not use the marketplace to request deposits, platform fees, or advance transfers. If another user asks you to send money before inspecting an item, decline and report the listing.",
        },
      ],
    },
    {
      id: "prohibited-conduct",
      title: "Prohibited conduct",
      blocks: [
        {
          type: "paragraph",
          text: "You must not use the marketplace for unlawful, deceptive, harmful, or abusive purposes. Prohibited items and behaviour are described in our [Acceptable Use Policy](/acceptable-use).",
        },
        {
          type: "list",
          items: [
            "Do not harass, threaten, or discriminate against other users.",
            "Do not post spam, duplicate listings, or misleading links.",
            "Do not attempt to bypass security controls, scrape data, or disrupt the service.",
            "Do not impersonate moderators, administrators, or other members.",
            "Do not use the marketplace to facilitate fraud or academic dishonesty.",
          ],
        },
      ],
    },
    {
      id: "reports-and-moderation",
      title: "Reports and moderation",
      blocks: [
        {
          type: "paragraph",
          text: "Signed-in users can report listings that appear to violate our rules. Reports are private and reviewed by moderators. We may hide or remove listings, issue warnings, restrict posting access, or suspend accounts when necessary to protect the community.",
        },
        {
          type: "paragraph",
          text: "Moderation decisions are made at our discretion. Knowingly submitting false or abusive reports is a violation of these terms.",
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        {
          type: "paragraph",
          text: "The marketplace name, design, software, and branding belong to Student Market Forum or its licensors. You retain ownership of content you publish, such as listing text and photos, and grant us a non-exclusive, worldwide, royalty-free licence to host, display, and distribute that content solely to operate and promote the marketplace.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party services",
      blocks: [
        {
          type: "paragraph",
          text: "The marketplace relies on third-party infrastructure and services, including Firebase and Google Cloud. Your use of those services may also be subject to their terms and policies. We are not responsible for the availability or performance of third-party services.",
        },
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      blocks: [
        {
          type: "paragraph",
          text: "The marketplace is provided on an as-is and as-available basis without warranties of any kind, whether express or implied, including merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that listings are accurate, that users are who they claim to be, or that the service will be uninterrupted or error-free.",
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of liability",
      blocks: [
        {
          type: "paragraph",
          text: "To the fullest extent permitted by law, Student Market Forum and its administrators, moderators, and partners are not liable for indirect, incidental, special, consequential, or punitive damages, or for losses arising from any transaction or interaction between users, including loss of money, property, or data.",
        },
      ],
    },
    {
      id: "termination",
      title: "Suspension and termination",
      blocks: [
        {
          type: "paragraph",
          text: "We may suspend or terminate your access to the marketplace at any time if you violate these terms or our policies, if required by law, or to protect the safety and security of the community. You may stop using the service at any time and request account deletion.",
        },
      ],
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to these terms",
      blocks: [
        {
          type: "paragraph",
          text: "We may update these terms to reflect changes in the marketplace or legal requirements. We will revise the effective date and version on this page. If you continue using the service after changes take effect, you accept the updated terms.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          type: "paragraph",
          text: `Questions about these terms can be sent to ${LEGAL_CONTACT_EMAIL}.`,
        },
      ],
    },
  ],
};

export const COOKIE_POLICY: PolicyDocumentContent = {
  route: "/cookies",
  title: "Cookie Policy",
  eyebrow: "Cookies",
  summary:
    "How Student Market Forum uses cookies, browser storage, and caching to keep you signed in, remember essential preferences, and deliver a reliable marketplace experience.",
  effectiveDate: EFFECTIVE_DATE,
  lastUpdated: LAST_UPDATED,
  version: VERSION,
  sections: [
    {
      id: "overview",
      title: "What this policy covers",
      blocks: [
        {
          type: "paragraph",
          text: "This Cookie Policy explains how we use cookies and similar technologies such as local storage, IndexedDB, and service worker caches when you use Student Market Forum. It should be read together with our [Privacy Policy](/privacy).",
        },
      ],
    },
    {
      id: "technologies-we-use",
      title: "Technologies we use",
      blocks: [
        {
          type: "paragraph",
          text: "We keep our use of browser storage deliberately small and focused on operating the marketplace safely:",
        },
        {
          type: "list",
          items: [
            "Essential authentication storage: cookies or browser storage used by Firebase Authentication to keep you signed in and protect your session.",
            "Security storage: tokens and identifiers used to prevent abuse and secure authenticated requests.",
            "Preference storage: local settings that help the app behave consistently between visits.",
            "Progressive web app cache: cached app files and static assets that let the interface load quickly and work more reliably on slow connections.",
          ],
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party services",
      blocks: [
        {
          type: "paragraph",
          text: "We use Firebase and Google Cloud for authentication, database, storage, and hosting services. These providers may set strictly necessary storage or process technical request data to deliver their services. We also load web fonts from Google Fonts; those requests include standard technical information such as your IP address and browser user agent.",
        },
      ],
    },
    {
      id: "what-we-do-not-use",
      title: "What we do not use",
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "No advertising cookies",
          text: "We do not use third-party advertising cookies, behavioural retargeting pixels, or sell browsing data to advertisers.",
        },
      ],
    },
    {
      id: "managing-your-preferences",
      title: "Managing cookies and storage",
      blocks: [
        {
          type: "list",
          items: [
            "You can block or delete cookies and site storage through your browser settings.",
            "Clearing storage may sign you out and remove cached app assets until you reload the marketplace.",
            "Because essential storage is required for sign-in and security, blocking it may prevent you from posting listings or reporting content.",
          ],
        },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          text: "If we change how we use cookies or similar technologies, we will update this page and revise the effective date and version. Material changes will be reflected before the new practice takes effect.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          type: "paragraph",
          text: `If you have questions about this Cookie Policy, contact ${LEGAL_CONTACT_EMAIL}.`,
        },
      ],
    },
  ],
};

export const ACCEPTABLE_USE_POLICY: PolicyDocumentContent = {
  route: "/acceptable-use",
  title: "Acceptable Use Policy",
  eyebrow: "Acceptable use",
  summary:
    "The community rules for buying and selling on Student Market Forum, including listing standards, prohibited items, and how moderators enforce the rules.",
  effectiveDate: EFFECTIVE_DATE,
  lastUpdated: LAST_UPDATED,
  version: VERSION,
  sections: [
    {
      id: "purpose",
      title: "Purpose of this policy",
      blocks: [
        {
          type: "paragraph",
          text: "Student Market Forum exists to help students pass on useful items within their campus community. This policy sets out what you can list, how you should behave, and what happens when rules are broken. It forms part of our [Terms of Service](/terms).",
        },
      ],
    },
    {
      id: "listing-standards",
      title: "Listing standards",
      blocks: [
        {
          type: "paragraph",
          text: "Every listing should be truthful, clear, and useful to a buyer. You should:",
        },
        {
          type: "list",
          items: [
            "Use a clear title that describes the actual item.",
            "Set a realistic price and state the currency shown in the form.",
            "Describe condition honestly, including scratches, faults, or missing parts.",
            "Choose the category that best matches the item.",
            "Add a campus location label that tells buyers where a meetup can happen.",
            "Upload clear photos of the item you are actually selling.",
            "Mark an item as sold or unavailable once it is no longer available.",
          ],
        },
      ],
    },
    {
      id: "prohibited-items",
      title: "Prohibited items",
      blocks: [
        {
          type: "paragraph",
          text: "The following items may not be listed on the marketplace:",
        },
        {
          type: "list",
          items: [
            "Weapons, ammunition, or anything designed to cause harm.",
            "Drugs, alcohol, tobacco, vaping products, and controlled substances.",
            "Stolen, counterfeit, or unauthorised goods.",
            "Exam papers, assignments, or services that facilitate academic dishonesty.",
            "Hazardous chemicals, explosives, or unsafe or recalled electronics.",
            "Live animals and restricted prescriptions or medical products.",
            "Accounts, personal data, or digital access that belongs to someone else.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "When in doubt, do not list it",
          text: "If an item seems unsafe, illegal, or against campus rules, leave it off the board. Moderators may remove prohibited listings without notice.",
        },
      ],
    },
    {
      id: "prohibited-behaviour",
      title: "Prohibited behaviour",
      blocks: [
        {
          type: "list",
          items: [
            "Harassment, threats, hate speech, or discriminatory comments.",
            "Fraud, scams, or requests for advance payments or platform fees.",
            "Spam, duplicate listings, or misleading links and descriptions.",
            "Impersonating another student, moderator, or administrator.",
            "Attempting to access accounts, data, or admin tools without permission.",
            "Scraping, automating, or interfering with the marketplace.",
            "Using reports to target or retaliate against other users.",
          ],
        },
      ],
    },
    {
      id: "contact-details-and-privacy",
      title: "Contact details and privacy",
      blocks: [
        {
          type: "paragraph",
          text: "Contact details added to a listing are public. Only publish contact information you are comfortable sharing, and do not publish another person's phone number, email, or address without their consent.",
        },
      ],
    },
    {
      id: "safety-expectations",
      title: "Safety expectations",
      blocks: [
        {
          type: "paragraph",
          text: "Meet in a busy public campus location, bring a friend when possible, inspect items before paying, and never send money in advance. Our [Trust & safety page](/safety) includes a meetup checklist and safe campus meeting spots.",
        },
      ],
    },
    {
      id: "reports-and-enforcement",
      title: "Reports and enforcement",
      blocks: [
        {
          type: "paragraph",
          text: "Users can report suspicious listings from the listing page. Moderators review reports and may take one or more of the following actions:",
        },
        {
          type: "list",
          items: [
            "Dismiss the report when no rule was broken.",
            "Hide a listing while an issue is reviewed.",
            "Remove a listing that breaks the rules.",
            "Restrict posting access or suspend accounts for serious or repeated violations.",
          ],
        },
        {
          type: "paragraph",
          text: "Moderation actions are recorded with a reason. We may also act on violations we discover ourselves, even without a report.",
        },
      ],
    },
    {
      id: "appeals-and-questions",
      title: "Appeals and questions",
      blocks: [
        {
          type: "paragraph",
          text: `If you believe a moderation decision was made in error, or you have questions about these rules, contact ${LEGAL_CONTACT_EMAIL}. Include the listing title or link and a short explanation.`,
        },
      ],
    },
  ],
};

export const POLICY_DOCUMENTS: readonly PolicyDocumentContent[] = [
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
  COOKIE_POLICY,
  ACCEPTABLE_USE_POLICY,
];

export function relatedPolicies(route: string): readonly PolicyDocumentContent[] {
  return POLICY_DOCUMENTS.filter((policy) => policy.route !== route);
}

export function policyByRoute(route: string): PolicyDocumentContent | undefined {
  return POLICY_DOCUMENTS.find((policy) => policy.route === route);
}
