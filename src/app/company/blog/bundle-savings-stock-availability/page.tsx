import { articleMetadata } from "@/features/company/blog/metadata";
import { bundleStockEconomicsArticle } from "@/features/company/blog/bundle-stock-economics-content";

export const metadata = articleMetadata(bundleStockEconomicsArticle);
export { BundleStockEconomicsPage as default } from "@/features/company/blog/bundle-stock-economics-page";
