import type { BlogArticle } from "./content";

export const bulkyDeliveryPromiseArticle: BlogArticle = {
  path: "/company/blog/bulky-item-delivery-charges",
  title: "The delivery charge needs to say where delivery ends.",
  description: "For bulky products, delivery price and delivery service belong together. Explain access, placement and any quote still needed before the customer pays.",
  summary: "A furniture buyer can accept the delivery price and still misunderstand what it buys. Make the service as clear as the charge.",
  searchTitle: "Bulky Item Delivery Charges: Explain the Service Before Payment",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/mixed-cart-shipping-costs", "/company/blog/write-delivery-promise"],
  sections: [
    { id: "service-behind-price", title: "The price is for a particular service" },
    { id: "unpriced-delivery", title: "An unpriced delivery is still an unfinished decision" },
    { id: "same-purchase", title: "Keep the delivery agreement with the order" },
  ],
  sources: [
    { label: "FedEx Freight: Different service levels for bulky residential deliveries", href: "https://www.fedexfreight.com/en-us/services/freight-direct" },
  ],
};
