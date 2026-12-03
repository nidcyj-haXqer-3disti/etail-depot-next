import { articleMetadata } from "@/features/company/blog/metadata";
import { backorderAuthorizationArticle } from "@/features/company/blog/backorder-authorization-content";

export const metadata = articleMetadata(backorderAuthorizationArticle);
export { BackorderAuthorizationPage as default } from "@/features/company/blog/backorder-authorization-page";
