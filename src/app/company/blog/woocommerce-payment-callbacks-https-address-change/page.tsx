import { articleMetadata } from "@/features/company/blog/metadata";
import { wooPaymentAddressChangeArticle } from "@/features/company/blog/woo-payment-address-change-content";

export const metadata = articleMetadata(wooPaymentAddressChangeArticle);
export { WooPaymentAddressChangePage as default } from "@/features/company/blog/woo-payment-address-change-page";
