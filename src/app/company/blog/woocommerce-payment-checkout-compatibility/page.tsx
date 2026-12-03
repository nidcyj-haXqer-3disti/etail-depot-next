import { articleMetadata } from "@/features/company/blog/metadata";
import { wooCheckoutCompatibilityArticle } from "@/features/company/blog/woo-checkout-compatibility-content";

export const metadata = articleMetadata(wooCheckoutCompatibilityArticle);
export { WooCheckoutCompatibilityPage as default } from "@/features/company/blog/woo-checkout-compatibility-page";
