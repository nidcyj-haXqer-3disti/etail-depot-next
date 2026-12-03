import { articleMetadata } from "@/features/company/blog/metadata";
import { freeShippingThresholdArticle } from "@/features/company/blog/free-shipping-threshold-content";

export const metadata = articleMetadata(freeShippingThresholdArticle);
export { FreeShippingThresholdPage as default } from "@/features/company/blog/free-shipping-threshold-page";
