import { articleMetadata } from "@/features/company/blog/metadata";
import { achCollectionChangeArticle } from "@/features/company/blog/ach-collection-change-content";

export const metadata = articleMetadata(achCollectionChangeArticle);
export { AchCollectionChangePage as default } from "@/features/company/blog/ach-collection-change-page";
