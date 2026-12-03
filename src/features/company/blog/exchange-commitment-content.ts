import type { BlogArticle } from "./content";

export const exchangeCommitmentArticle: BlogArticle = {
  path: "/company/blog/product-exchange-stock-payment-balance",
  title: "An exchange promise needs stock behind it",
  description: "An approved exchange still needs available stock, an agreed replacement and a clear payment balance. Keep those decisions connected before promising the next shipment.",
  summary: "A return approval does not reserve a replacement or settle its price difference. Give the customer one agreement the warehouse and payment team can actually carry out.",
  searchTitle: "Product Exchanges: Replacement Stock, Price Differences and Payments",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/compare-processing-quotes-for-a-high-return-store", "/company/blog/repair-replacement-chargeback-evidence"],
  sections: [
    { id: "promise-the-available-item", title: "Before saying yes, find out what yes commits you to" },
    { id: "explain-the-difference", title: "The customer should recognize the amount due" },
    { id: "keep-the-sale-connected", title: "A new warehouse order is not necessarily a new sale" },
  ],
  sources: [
    { label: "Shopify: Exchange inventory and return financials", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns" },
    { label: "Shopify: Return processing and exchange fulfillment", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns" },
    { label: "Trolleys: Eligible refund actions and payment records", href: "/services/refunds" },
  ],
};
