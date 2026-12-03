import { articleMetadata } from "@/features/company/blog/metadata";
import { wooFinalCalculationArticle } from "@/features/company/blog/woo-final-calculation-content";

export const metadata = articleMetadata(wooFinalCalculationArticle);
export { WooFinalCalculationPage as default } from "@/features/company/blog/woo-final-calculation-page";
