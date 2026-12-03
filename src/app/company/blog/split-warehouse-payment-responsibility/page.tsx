import { articleMetadata } from "@/features/company/blog/metadata";
import { splitWarehousePaymentArticle } from "@/features/company/blog/split-warehouse-payment-content";

export const metadata = articleMetadata(splitWarehousePaymentArticle);
export { SplitWarehousePaymentPage as default } from "@/features/company/blog/split-warehouse-payment-page";
