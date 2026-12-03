import type { BlogArticle } from "./content";

export const wooHposOrderHistoryArticle: BlogArticle = {
  path: "/company/blog/woocommerce-hpos-payment-order-history",
  title: "Your older WooCommerce orders belong in the HPOS test",
  description: "Changing WooCommerce order storage needs more than a new checkout test. Verify that existing order references, payment actions and connected workflows still work.",
  summary: "HPOS changes where WooCommerce keeps order data. The merchant’s acceptance decision should include the orders that still need capture, refund or investigation after the change.",
  searchTitle: "WooCommerce HPOS Gateway Compatibility and Existing Payment Orders",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-without-correct-order-reference", "/company/blog/payment-migration-rollback-decision"],
  sections: [
    { id: "follow-the-order", title: "Follow everyone who reads or changes the order" },
    { id: "working-order-record", title: "Establish which order record is current" },
    { id: "older-purchases", title: "Test the work left on an earlier purchase" },
    { id: "change-and-recovery", title: "Keep recovery tied to actual payment activity" },
  ],
  sources: [
    { label: "WooCommerce: HPOS working tables and synchronization", href: "https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/" },
    { label: "WooCommerce: Extension and custom code compatibility with HPOS", href: "https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/recipe-book/" },
    { label: "Visa Acceptance Solutions: WooCommerce plugin and HPOS support", href: "https://developer.cybersource.com/technology-partners/WooCommerce.html" },
    { label: "WooCommerce: Order storage migration and incompatible extensions", href: "https://woocommerce.com/document/high-performance-order-storage/" },
  ],
};
