import { articleMetadata } from "@/features/company/blog/metadata";
import { localPaymentSaveFailureArticle } from "@/features/company/blog/local-payment-save-failure-content";

export const metadata = articleMetadata(localPaymentSaveFailureArticle);
export { LocalPaymentSaveFailurePage as default } from "@/features/company/blog/local-payment-save-failure-page";
