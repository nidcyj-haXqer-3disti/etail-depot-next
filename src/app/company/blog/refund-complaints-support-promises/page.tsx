import { articleMetadata } from "@/features/company/blog/metadata";
import { refundConversationArticle } from "@/features/company/blog/refund-conversation-content";

export const metadata = articleMetadata(refundConversationArticle);
export { RefundConversationPage as default } from "@/features/company/blog/refund-conversation-page";
