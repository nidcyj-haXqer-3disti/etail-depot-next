import { articleMetadata } from "@/features/company/blog/metadata";
import { detailedPaymentDataArticle } from "@/features/company/blog/detailed-payment-data-content";

export const metadata = articleMetadata(detailedPaymentDataArticle);
export { DetailedPaymentDataPage as default } from "@/features/company/blog/detailed-payment-data-page";
