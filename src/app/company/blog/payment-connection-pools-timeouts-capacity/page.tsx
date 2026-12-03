import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentWaitingCapacityArticle } from "@/features/company/blog/payment-waiting-capacity-content";

export const metadata = articleMetadata(paymentWaitingCapacityArticle);
export { PaymentWaitingCapacityPage as default } from "@/features/company/blog/payment-waiting-capacity-page";
