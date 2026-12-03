import { articleMetadata } from "@/features/company/blog/metadata";
import { bulkRefundReviewArticle } from "@/features/company/blog/bulk-refund-review-content";

export const metadata = articleMetadata(bulkRefundReviewArticle);
export { BulkRefundReviewPage as default } from "@/features/company/blog/bulk-refund-review-page";
