import { articleMetadata } from "@/features/company/blog/metadata";
import { uncollectedPickupArticle } from "@/features/company/blog/uncollected-pickup-content";

export const metadata = articleMetadata(uncollectedPickupArticle);
export { UncollectedPickupPage as default } from "@/features/company/blog/uncollected-pickup-page";
