import { articleMetadata } from "@/features/company/blog/metadata";
import { returnFeedbackArticle } from "@/features/company/blog/return-feedback-content";

export const metadata = articleMetadata(returnFeedbackArticle);
export { ReturnFeedbackPage as default } from "@/features/company/blog/return-feedback-page";
