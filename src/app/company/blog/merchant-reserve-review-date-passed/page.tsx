import { articleMetadata } from "@/features/company/blog/metadata";
import { reserveReviewDateArticle } from "@/features/company/blog/reserve-review-date-content";

export const metadata = articleMetadata(reserveReviewDateArticle);
export { ReserveReviewDatePage as default } from "@/features/company/blog/reserve-review-date-page";
