import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentOrderLinksArticle } from "@/features/company/blog/payment-order-links-content";

export const metadata = articleMetadata(paymentOrderLinksArticle);
export { PaymentOrderLinksPage as default } from "@/features/company/blog/payment-order-links-page";
