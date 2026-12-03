import type { BlogArticle } from "./content";

export const merchantAccessRecoveryArticle: BlogArticle = {
  path: "/company/blog/merchant-administrator-account-recovery",
  title: "Before the only payment administrator loses access",
  description: "Plan how authorized staff regain merchant account access when a phone, inbox or administrator is unavailable. Keep recovery usable without making a permanent security exception.",
  summary: "Checkout can keep taking orders while the person who manages payments is locked out. Prepare the recovery route before an urgent refund or account question depends on it.",
  searchTitle: "Merchant Account Recovery and Emergency Administrator Access",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/account-takeover-fraud", "/company/blog/payment-provider-contractor-access"],
  sections: [
    { id: "recover-the-right-account", title: "Identify the account before it becomes urgent" },
    { id: "protect-the-fallback", title: "A recovery method needs its own protection" },
    { id: "return-to-normal-access", title: "End the emergency when ordinary access is restored" },
  ],
  sources: [
    { label: "Visa Acceptance: Business Center password reset and recovery prerequisites", href: "https://support.visaacceptance.com/knowledgebase/knowledgearticle/?code=000002023" },
    { label: "Visa Acceptance: When a Business Center recovery method is missing", href: "https://support.visaacceptance.com/knowledgebase/Knowledgearticle/?code=000003918" },
    { label: "NIST: Account recovery and secure storage of saved recovery codes", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
    { label: "PCI SSC: Controlled emergency access and individual accountability", href: "https://www.pcisecuritystandards.org/faqs/1080/" },
    { label: "Trolleys: Secure account support handoff", href: "/developers/developer-tools#support-handoff" },
  ],
};
