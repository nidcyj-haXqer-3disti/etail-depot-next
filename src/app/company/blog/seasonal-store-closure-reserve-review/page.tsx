import { articleMetadata } from "@/features/company/blog/metadata";
import { seasonalReserveReviewArticle } from "@/features/company/blog/seasonal-reserve-review-content";

export const metadata = articleMetadata(seasonalReserveReviewArticle);
export { SeasonalReserveReviewPage as default } from "@/features/company/blog/seasonal-reserve-review-page";
