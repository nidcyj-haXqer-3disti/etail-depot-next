import { articleMetadata } from "@/features/company/blog/metadata";
import { storeGrowthComparisonArticle } from "@/features/company/blog/store-growth-comparison-content";

export const metadata = articleMetadata(storeGrowthComparisonArticle);
export { StoreGrowthComparisonPage as default } from "@/features/company/blog/store-growth-comparison-page";
