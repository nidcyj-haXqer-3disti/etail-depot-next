import { articleMetadata } from "@/features/company/blog/metadata";
import { returnDeadlineArticle } from "@/features/company/blog/return-deadline-content";

export const metadata = articleMetadata(returnDeadlineArticle);
export { ReturnDeadlinePage as default } from "@/features/company/blog/return-deadline-page";
