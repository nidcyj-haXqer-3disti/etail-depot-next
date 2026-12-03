import type { BlogArticle } from "./content";

export const wooVirtualOrderCaptureArticle: BlogArticle = {
  path: "/company/blog/woocommerce-virtual-products-payment-capture",
  title: "A virtual WooCommerce order still needs a capture decision",
  description: "Virtual products can remove shipping without removing work to deliver. Align the Visa Acceptance Solutions capture settings with the actual service, download and order result.",
  summary: "Product flags, capture triggers and customer access describe different parts of a sale. A store selling virtual items needs to understand how those parts meet.",
  searchTitle: "WooCommerce Virtual Products, Automatic Capture and Download Access",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-capture", "/company/blog/start-a-digital-product-business"],
  sections: [
    { id: "what-virtual-means", title: "Virtual describes shipping, not the whole promise" },
    { id: "capture-trigger", title: "Choose the event that actually collects the payment" },
    { id: "access-and-result", title: "A download and a payment need their own evidence" },
    { id: "mixed-purchase", title: "Review the purchase when its contents change" },
  ],
  sources: [
    { label: "WooCommerce: Virtual and downloadable product distinctions", href: "https://woocommerce.com/document/managing-products/virtual-downloadable/" },
    { label: "Cybersource: Visa Acceptance Solutions capture settings", href: "https://developer.cybersource.com/docs/cybs/en-us/isv-plugins/admin/all/na/isv-plugin-o/built-by-us/wc-introduction/wc-configuration/wc-minimum-configuration.html" },
    { label: "WooCommerce: Payment and fulfillment order states", href: "https://woocommerce.com/document/managing-orders/order-statuses/" },
    { label: "WooCommerce: Download access and payment verification", href: "https://woocommerce.com/document/completed-order-email-doesnt-contain-download-links/" },
  ],
};
