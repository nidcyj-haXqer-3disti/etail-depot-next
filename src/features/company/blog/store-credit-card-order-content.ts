import type { BlogArticle } from "./content";

export const storeCreditCardOrderArticle: BlogArticle = {
  path: "/company/blog/store-credit-and-card-order-payments",
  title: "The order was $100. The card payment was only $65.",
  description: "An order paid with store credit and a card needs both records. Keep the credit used, the card result and any later refund allocation connected to the same purchase.",
  summary: "Store credit can complete part of a purchase without producing a new card payment. The difference matters during recovery, reporting and returns.",
  searchTitle: "Orders Paid With Store Credit and a Card: Balances and Refunds",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/credit-notes", "/company/blog/partial-card-authorization-order-balance"],
  sections: [
    { id: "what-paid-the-order", title: "The smaller card payment can be correct" },
    { id: "when-the-card-fails", title: "A failed card attempt leaves two records to inspect" },
    { id: "return-the-right-value", title: "A return needs a destination for each amount" },
  ],
  sources: [
    { label: "Shopify: Store credit transactions and customer balances", href: "https://help.shopify.com/en/manual/customers/store-credit" },
    { label: "Shopify: Gift cards and their redemption codes", href: "https://help.shopify.com/en/manual/products/gift-card-products/redeem-gift-card" },
    { label: "Shopify: Refund allocation across payment methods", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders" },
  ],
};
