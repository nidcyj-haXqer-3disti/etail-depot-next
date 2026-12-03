import { articleMetadata } from "@/features/company/blog/metadata";
import { submittedOrderVersionArticle } from "@/features/company/blog/submitted-order-version-content";

export const metadata = articleMetadata(submittedOrderVersionArticle);
export { SubmittedOrderVersionPage as default } from "@/features/company/blog/submitted-order-version-page";
