import { articleMetadata } from "@/features/company/blog/metadata";
import { forgottenPaymentEntryArticle } from "@/features/company/blog/forgotten-payment-entry-content";

export const metadata = articleMetadata(forgottenPaymentEntryArticle);
export { ForgottenPaymentEntryPage as default } from "@/features/company/blog/forgotten-payment-entry-page";
