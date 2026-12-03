import { articleMetadata } from "@/features/company/blog/metadata";
import { cashPricePromiseArticle } from "@/features/company/blog/cash-price-promise-content";

export const metadata = articleMetadata(cashPricePromiseArticle);
export { CashPricePromisePage as default } from "@/features/company/blog/cash-price-promise-page";
