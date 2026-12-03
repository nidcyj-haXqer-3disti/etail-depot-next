import { articleMetadata } from "@/features/company/blog/metadata";
import { achPayerAuthorityArticle } from "@/features/company/blog/ach-payer-authority-content";

export const metadata = articleMetadata(achPayerAuthorityArticle);
export { AchPayerAuthorityPage as default } from "@/features/company/blog/ach-payer-authority-page";
