import { articleMetadata } from "@/features/company/blog/metadata";
import { achSinglePermissionArticle } from "@/features/company/blog/ach-single-permission-content";

export const metadata = articleMetadata(achSinglePermissionArticle);
export { AchSinglePermissionPage as default } from "@/features/company/blog/ach-single-permission-page";
