import type { BlogArticle } from "./content";

export const merchantStaffAccessArticle: BlogArticle = {
  path: "/company/blog/shared-merchant-login-staff-permissions",
  title: "When every payment change is signed “admin”",
  description: "A shared merchant login can hide who issued a refund, exported customer records or changed an account. Match staff access to the work, then retire it when that work ends.",
  summary: "The store password may be convenient until the business needs to explain a change. Named access makes responsibilities easier to assign and unnecessary permissions easier to remove.",
  searchTitle: "Shared Merchant Logins and Staff Payment Permissions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-provider-contractor-access", "/company/blog/digital-payment-security"],
  sections: [
    { id: "start-with-the-work", title: "Start with the work each person needs to do" },
    { id: "where-access-follows", title: "The permission travels beyond the counter" },
    { id: "when-the-work-ends", title: "A departure needs more than a new password" },
  ],
  sources: [
    { label: "Visa Acceptance: Business Center users, roles and access management", href: "https://support.visaacceptance.com/knowledgebase/knowledgearticle/?code=000001613" },
    { label: "PCI SSC: Individual accountability and exceptional shared credentials", href: "https://www.pcisecuritystandards.org/faqs/1080/" },
    { label: "FTC: Limiting access and protecting information on staff devices", href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business" },
    { label: "Trolleys: Additional DBAs and separate legal companies", href: "/resources/merchant-account-setup#additional-mid" },
    { label: "Trolleys: Account access responsibilities", href: "/company/legal/security-policy#account-access" },
  ],
};
