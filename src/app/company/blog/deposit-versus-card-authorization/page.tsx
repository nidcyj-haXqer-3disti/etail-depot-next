import { articleMetadata } from "@/features/company/blog/metadata";
import { depositOrAuthorizationArticle } from "@/features/company/blog/deposit-or-authorization-content";

export const metadata = articleMetadata(depositOrAuthorizationArticle);
export { DepositOrAuthorizationPage as default } from "@/features/company/blog/deposit-or-authorization-page";
