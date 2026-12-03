import { articleMetadata } from "@/features/company/blog/metadata";
import { paidByOtherMeansArticle } from "@/features/company/blog/paid-by-other-means-content";

export const metadata = articleMetadata(paidByOtherMeansArticle);
export { PaidByOtherMeansPage as default } from "@/features/company/blog/paid-by-other-means-page";
