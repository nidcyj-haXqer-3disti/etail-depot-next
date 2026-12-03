import type { BlogArticle } from "./content";

export const paymentSdkUpgradeArticle: BlogArticle = {
  path: "/company/blog/cybersource-sdk-upgrade-response-compatibility",
  title: "The payment library update is small. The acceptance decision is not.",
  description: "An SDK upgrade can change request handling and how responses reach your store. Review the actual version change and prove the payment outcomes your business relies on.",
  summary: "A successful install does not establish payment compatibility. Accept the changed client, response handling and recovery together while preserving strict checks on financial decisions.",
  searchTitle: "Cybersource SDK Upgrades and Payment Response Compatibility",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/signed-payment-request-clock-proxy-body", "/company/blog/payment-gateway-testing"],
  sections: [
    { id: "name-the-change", title: "Name the change behind the version number" },
    { id: "read-the-response", title: "Read a new field without inventing a new payment decision" },
    { id: "test-your-operations", title: "Accept the operations your business actually uses" },
    { id: "keep-maintenance-possible", title: "Make the next upgrade easier to judge" },
  ],
  sources: [
    { label: "Cybersource: Official Node.js SDK release history", href: "https://github.com/CyberSource/cybersource-rest-client-node/releases" },
    { label: "Cybersource: Unified Checkout response compatibility guidance", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/uc-intro/uc-token-get-pymnt-details.html" },
    { label: "Cybersource: Official .NET SDK model extensions", href: "https://github.com/CyberSource/cybersource-rest-client-dotnet/blob/master/Model-Extensions.md" },
    { label: "Cybersource: Sandbox testing boundaries", href: "https://developer.cybersource.com/hello-world/testing-guide.html" },
    { label: "Cybersource: Payment timeout recovery", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
