import { articleMetadata } from "@/features/company/blog/metadata";
import { lastItemConcurrencyArticle } from "@/features/company/blog/last-item-concurrency-content";

export const metadata = articleMetadata(lastItemConcurrencyArticle);
export { LastItemConcurrencyPage as default } from "@/features/company/blog/last-item-concurrency-page";
