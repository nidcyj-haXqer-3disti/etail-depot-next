import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutUpsellArticle } from "@/features/company/blog/checkout-upsell-content";

export const metadata = articleMetadata(checkoutUpsellArticle);
export { CheckoutUpsellPage as default } from "@/features/company/blog/checkout-upsell-page";
