import { articleMetadata } from "@/features/company/blog/metadata";
import { achCorporateDebitBlockArticle } from "@/features/company/blog/ach-corporate-debit-block-content";

export const metadata = articleMetadata(achCorporateDebitBlockArticle);
export { AchCorporateDebitBlockPage as default } from "@/features/company/blog/ach-corporate-debit-block-page";
