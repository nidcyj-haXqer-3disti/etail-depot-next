import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentReferenceIdentityArticle } from "@/features/company/blog/payment-reference-identity-content";

export const metadata = articleMetadata(paymentReferenceIdentityArticle);
export { PaymentReferenceIdentityPage as default } from "@/features/company/blog/payment-reference-identity-page";
