import type { BlogArticle } from "./content";

export const checkoutScriptPermissionsArticle: BlogArticle = {
  path: "/company/blog/checkout-scripts-browser-extension-permissions",
  title: "The payment fields are hosted. Who controls the rest of checkout?",
  description: "A checkout script and a staff browser extension create different kinds of access. Decide who approves them, what they may reach and who removes them when the job ends.",
  summary: "A small marketing addition can change the page where customers pay. Hosted payment fields still need a website team that understands what else runs around them.",
  searchTitle: "Checkout Script Security and Browser Extension Permissions",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/custom-checkout-dependencies-support-ownership", "/company/blog/checkout-browser-restrictions-payment-fields"],
  sections: [
    { id: "permission-to-change-checkout", title: "A marketing request can also be a checkout change" },
    { id: "hosted-fields-and-the-page", title: "Establish what the hosted payment form protects" },
    { id: "staff-browser-access", title: "The employee’s browser is a separate access decision" },
    { id: "keep-an-owner", title: "Keep an owner after the campaign ends" },
  ],
  sources: [
    { label: "OWASP: Third party JavaScript risks and management", href: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html" },
    { label: "PCI SSC: SAQ A eligibility and protection against script attacks", href: "https://www.pcisecuritystandards.org/faqs/1588/" },
    { label: "Chrome for Developers: Extension permissions and host access", href: "https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions" },
    { label: "Trolleys: Checkout testing and launch checks", href: "/developers/testing" },
  ],
};
