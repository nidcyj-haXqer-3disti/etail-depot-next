import { articleMetadata } from "@/features/company/blog/metadata";
import { wooExistingOrderPaymentArticle } from "@/features/company/blog/woo-existing-order-payment-content";

export const metadata = articleMetadata(wooExistingOrderPaymentArticle);
export { WooExistingOrderPaymentPage as default } from "@/features/company/blog/woo-existing-order-payment-page";
