import { articleMetadata } from "@/features/company/blog/metadata";
import { weightedGoodsPaymentArticle } from "@/features/company/blog/weighted-goods-payment-content";

export const metadata = articleMetadata(weightedGoodsPaymentArticle);
export { WeightedGoodsPaymentPage as default } from "@/features/company/blog/weighted-goods-payment-page";
