import { articleMetadata } from "@/features/company/blog/metadata";
import { readablePaymentPoliciesArticle } from "@/features/company/blog/readable-payment-policies-content";

export const metadata = articleMetadata(readablePaymentPoliciesArticle);
export { ReadablePaymentPoliciesPage as default } from "@/features/company/blog/readable-payment-policies-page";
