import { articleMetadata } from "@/features/company/blog/metadata";
import { shippingProgressArticle } from "@/features/company/blog/shipping-progress-content";

export const metadata = articleMetadata(shippingProgressArticle);
export { ShippingProgressPage as default } from "@/features/company/blog/shipping-progress-page";
