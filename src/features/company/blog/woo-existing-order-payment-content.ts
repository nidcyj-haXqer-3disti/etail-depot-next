import type { BlogArticle } from "./content";

export const wooExistingOrderPaymentArticle: BlogArticle = {
  path: "/company/blog/woocommerce-existing-order-payment-page",
  title: "The WooCommerce order already exists. Can its customer pay?",
  description: "An invoice email and a customer account can lead to an existing WooCommerce order. Review who can open that payment page, what is due and where the payment result belongs.",
  summary: "A successful new checkout does not prove that a customer can pay an earlier or manually created order. Follow the actual payment link and preserve the purchase behind it.",
  searchTitle: "WooCommerce Order Payment Pages, Invoice Links and Manual Orders",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/create-an-invoice", "/company/blog/payment-without-correct-order-reference"],
  sections: [
    { id: "right-customer", title: "Review the link as the customer who owns the order" },
    { id: "existing-purchase", title: "The payment page inherits an existing purchase" },
    { id: "older-email", title: "An older email remains part of the store" },
    { id: "finish-original-order", title: "Finish against the original order" },
  ],
  sources: [
    { label: "WooCommerce: Paying existing orders and customer verification", href: "https://woocommerce.com/document/managing-orders/paying-for-orders/" },
    { label: "WooCommerce: Manual orders and customer payment links", href: "https://woocommerce.com/document/managing-orders/view-edit-or-add-an-order/" },
    { label: "WooCommerce: Checkout and account payment endpoints", href: "https://woocommerce.com/document/configuring-woocommerce-settings/advanced/" },
    { label: "Cybersource: Verifying an uncertain payment result", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
