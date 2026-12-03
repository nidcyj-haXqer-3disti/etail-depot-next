import { articleMetadata } from "@/features/company/blog/metadata";
import { batchTimeChangeArticle } from "@/features/company/blog/batch-time-change-content";

export const metadata = articleMetadata(batchTimeChangeArticle);
export { BatchTimeChangePage as default } from "@/features/company/blog/batch-time-change-page";
