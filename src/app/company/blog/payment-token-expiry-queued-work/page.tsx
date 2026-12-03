import { articleMetadata } from "@/features/company/blog/metadata";
import { queuedPaymentCredentialArticle } from "@/features/company/blog/queued-payment-credential-content";

export const metadata = articleMetadata(queuedPaymentCredentialArticle);
export { QueuedPaymentCredentialPage as default } from "@/features/company/blog/queued-payment-credential-page";
