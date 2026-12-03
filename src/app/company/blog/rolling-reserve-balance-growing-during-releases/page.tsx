import { articleMetadata } from "@/features/company/blog/metadata";
import { reserveGrowthArticle } from "@/features/company/blog/reserve-growth-content";

export const metadata = articleMetadata(reserveGrowthArticle);
export { ReserveGrowthPage as default } from "@/features/company/blog/reserve-growth-page";
