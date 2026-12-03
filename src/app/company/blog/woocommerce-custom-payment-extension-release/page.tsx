import { articleMetadata } from "@/features/company/blog/metadata";
import { wooCustomPaymentReleaseArticle } from "@/features/company/blog/woo-custom-payment-release-content";

export const metadata = articleMetadata(wooCustomPaymentReleaseArticle);
export { WooCustomPaymentReleasePage as default } from "@/features/company/blog/woo-custom-payment-release-page";
