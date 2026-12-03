import type { BlogArticle } from "./content";

export const forgottenPaymentEntryArticle: BlogArticle = {
  path: "/company/blog/forgotten-payment-forms-security-ownership",
  title: "The quiet payment page still needs an owner",
  description: "An old campaign form or occasional payment tool can still expose the merchant account. Review its purpose, controls, access and upkeep beyond the main checkout.",
  summary: "A payment page does not become harmless when the team stops promoting it. Its owner, account connection and protections still need to be understood.",
  searchTitle: "Protecting Forgotten Payment Forms and Merchant Payment Access",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/card-testing-payment-attempts-without-orders", "/company/blog/retire-old-checkout-code-pending-payments"],
  sections: [
    { id: "outside-main-checkout", title: "The payment account extends beyond the main checkout" },
    { id: "ownership-has-a-cost", title: "The software fee does not buy someone’s attention" },
  ],
  sources: [
    { label: "OWASP: Application entry points and changes in exposure", href: "https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html" },
    { label: "Stripe: Payment and saved-card routes targeted by card testing", href: "https://docs.stripe.com/disputes/prevention/card-testing" },
    { label: "Cybersource: Business Center and Virtual Terminal access restrictions", href: "https://support.visaacceptance.com/knowledgebase/knowledgearticle/?code=000002851" },
    { label: "Trolleys: Activities requiring specific written approval", href: "/company/legal/acceptable-use#review" },
  ],
};
