import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutCacheBoundaryArticle } from "@/features/company/blog/checkout-cache-boundary-content";

export const metadata = articleMetadata(checkoutCacheBoundaryArticle);
export { CheckoutCacheBoundaryPage as default } from "@/features/company/blog/checkout-cache-boundary-page";
