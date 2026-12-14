import type { BlogArticle } from "./content";

export const shopifyGatewayFitArticle: BlogArticle = {
  path: "/company/blog/shopify-gateway-compatibility",
  title: "A gateway listing is not yet a payment connection.",
  description: "Before choosing a Shopify payment provider, confirm the actual app, store eligibility, account access and customer payment journey.",
  summary: "A provider directory helps identify candidates. The buying decision depends on the connection available to the particular Shopify store and the business behind it.",
  searchTitle: "Checking Shopify gateway compatibility before choosing Trolleys",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/shopify-payment-buttons-different-providers", "/company/blog/shopify-payments-external-provider-costs"],
  sections: [
    { id: "name-the-connection", title: "Start with the connection the store would actually use" },
    { id: "missing-provider", title: "A missing option needs an explanation" },
    { id: "customer-journey", title: "Confirm what the customer will experience" },
    { id: "compatibility-decision", title: "Make compatibility part of the buying decision" },
  ],
  sources: [
    { label: "Shopify: Configuring payment providers", href: "https://help.shopify.com/en/manual/payments/third-party-providers/configuring-providers" },
    { label: "Shopify: Direct and external providers", href: "https://help.shopify.com/en/manual/payments/third-party-providers" },
    { label: "Cybersource: Shopify integration", href: "https://developer.cybersource.com/technology-partners/Shopify_Managed.html" },
    { label: "Trolleys: Shopify connection guide", href: "/resources/shopify-gateway-integration" },
  ],
};
