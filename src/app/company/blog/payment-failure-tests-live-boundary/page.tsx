import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentFailureRehearsalArticle } from "@/features/company/blog/payment-failure-rehearsal-content";

export const metadata = articleMetadata(paymentFailureRehearsalArticle);
export { PaymentFailureRehearsalPage as default } from "@/features/company/blog/payment-failure-rehearsal-page";
