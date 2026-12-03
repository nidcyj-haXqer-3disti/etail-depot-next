import { articleMetadata } from "@/features/company/blog/metadata";
import { achAuthorizationRecordArticle } from "@/features/company/blog/ach-authorization-record-content";

export const metadata = articleMetadata(achAuthorizationRecordArticle);
export { AchAuthorizationRecordPage as default } from "@/features/company/blog/ach-authorization-record-page";
