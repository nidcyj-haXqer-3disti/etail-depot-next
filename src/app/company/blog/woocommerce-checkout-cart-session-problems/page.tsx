import { articleMetadata } from "@/features/company/blog/metadata";
import { wooCommerceCheckoutStateArticle } from "@/features/company/blog/woocommerce-checkout-state-content";

export const metadata = articleMetadata(wooCommerceCheckoutStateArticle);
export { WooCommerceCheckoutStatePage as default } from "@/features/company/blog/woocommerce-checkout-state-page";
