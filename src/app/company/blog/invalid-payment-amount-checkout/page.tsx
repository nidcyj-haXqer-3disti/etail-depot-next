import { articleMetadata } from "@/features/company/blog/metadata";
import { invalidPaymentAmountArticle } from "@/features/company/blog/invalid-payment-amount-content";

export const metadata = articleMetadata(invalidPaymentAmountArticle);
export { InvalidPaymentAmountPage as default } from "@/features/company/blog/invalid-payment-amount-page";
