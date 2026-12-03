import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentReplyAiArticle } from "@/features/company/blog/payment-reply-ai-content";

export const metadata = articleMetadata(paymentReplyAiArticle);
export { PaymentReplyAiPage as default } from "@/features/company/blog/payment-reply-ai-page";
