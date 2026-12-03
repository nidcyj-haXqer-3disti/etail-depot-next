import { articleMetadata } from "@/features/company/blog/metadata";
import { verbalAuthorizationRecordArticle } from "@/features/company/blog/verbal-authorization-record-content";

export const metadata = articleMetadata(verbalAuthorizationRecordArticle);
export { VerbalAuthorizationRecordPage as default } from "@/features/company/blog/verbal-authorization-record-page";
