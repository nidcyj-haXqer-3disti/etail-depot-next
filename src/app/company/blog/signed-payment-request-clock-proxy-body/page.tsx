import { articleMetadata } from "@/features/company/blog/metadata";
import { signedPaymentRequestArticle } from "@/features/company/blog/signed-payment-request-content";

export const metadata = articleMetadata(signedPaymentRequestArticle);
export { SignedPaymentRequestPage as default } from "@/features/company/blog/signed-payment-request-page";
