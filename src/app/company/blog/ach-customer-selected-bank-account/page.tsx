import { articleMetadata } from "@/features/company/blog/metadata";
import { achIntendedAccountArticle } from "@/features/company/blog/ach-intended-account-content";

export const metadata = articleMetadata(achIntendedAccountArticle);
export { AchIntendedAccountPage as default } from "@/features/company/blog/ach-intended-account-page";
