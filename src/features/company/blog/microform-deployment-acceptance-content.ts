import type { BlogArticle } from "./content";

export const microformDeploymentAcceptanceArticle: BlogArticle = {
  path: "/company/blog/microform-domain-library-deployment",
  title: "The Microform demo has to work at the address customers use",
  description: "A local Microform success does not establish that the deployed origin, browser library and gateway environment agree. Make those dependencies part of accepting the payment connection.",
  summary: "Microform v2 uses explicit website origins and a library supplied through its session response. Verify the actual deployed arrangement without weakening browser protections or carrying local shortcuts into production.",
  searchTitle: "Cybersource Microform Domain, Localhost and JavaScript Library Problems",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/integrate-a-payment-gateway-into-a-website", "/company/blog/payment-gateway-testing"],
  sections: [
    { id: "accept-the-real-origin", title: "Accept the address that will actually host payment" },
    { id: "keep-the-library-paired", title: "The session and its library belong together" },
    { id: "keep-environments-deliberate", title: "A local exception belongs to local development" },
    { id: "finish-the-deployed-purchase", title: "Acceptance ends with the deployed purchase" },
  ],
  sources: [
    { label: "Cybersource: Exact target origins and localhost exception", href: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/rest/api-fields/target-origins.html" },
    { label: "Cybersource: Microform v2 capture context requirements", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/micro-v2-reference/flex-capture-context-api-intro.html" },
    { label: "Cybersource: Microform v2 client library and integrity values", href: "https://developer.cybersource.com/docs/cybs/en-us/digital-accept-flex/developer/all/rest/digital-accept-flex/microform-integ-v2/micro-getting-started-pay-card/micro-getting-started-pay-card-cs-setup.html" },
  ],
};
