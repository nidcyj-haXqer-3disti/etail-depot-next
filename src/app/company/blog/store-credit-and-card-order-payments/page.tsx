import { articleMetadata } from "@/features/company/blog/metadata";
import { storeCreditCardOrderArticle } from "@/features/company/blog/store-credit-card-order-content";

export const metadata = articleMetadata(storeCreditCardOrderArticle);
export { StoreCreditCardOrderPage as default } from "@/features/company/blog/store-credit-card-order-page";
