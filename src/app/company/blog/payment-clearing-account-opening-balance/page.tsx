import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentClearingHistoryArticle } from "@/features/company/blog/payment-clearing-history-content";

export const metadata = articleMetadata(paymentClearingHistoryArticle);
export { PaymentClearingHistoryPage as default } from "@/features/company/blog/payment-clearing-history-page";
