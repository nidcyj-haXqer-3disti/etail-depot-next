import { articleMetadata } from "@/features/company/blog/metadata";
import { orderMinimumMarginArticle } from "@/features/company/blog/order-minimum-margin-content";

export const metadata = articleMetadata(orderMinimumMarginArticle);
export { OrderMinimumMarginPage as default } from "@/features/company/blog/order-minimum-margin-page";
