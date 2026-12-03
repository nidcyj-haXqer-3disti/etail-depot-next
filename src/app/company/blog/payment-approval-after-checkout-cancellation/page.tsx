import { articleMetadata } from "@/features/company/blog/metadata";
import { latePaymentOrderDecisionArticle } from "@/features/company/blog/late-payment-order-decision-content";

export const metadata = articleMetadata(latePaymentOrderDecisionArticle);
export { LatePaymentOrderDecisionPage as default } from "@/features/company/blog/late-payment-order-decision-page";
