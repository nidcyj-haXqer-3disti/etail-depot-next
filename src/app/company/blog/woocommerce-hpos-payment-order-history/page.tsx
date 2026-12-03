import { articleMetadata } from "@/features/company/blog/metadata";
import { wooHposOrderHistoryArticle } from "@/features/company/blog/woo-hpos-order-history-content";

export const metadata = articleMetadata(wooHposOrderHistoryArticle);
export { WooHposOrderHistoryPage as default } from "@/features/company/blog/woo-hpos-order-history-page";
