import { articleMetadata } from "@/features/company/blog/metadata";
import { partialAuthorizationBalanceArticle } from "@/features/company/blog/partial-authorization-balance-content";

export const metadata = articleMetadata(partialAuthorizationBalanceArticle);
export { PartialAuthorizationBalancePage as default } from "@/features/company/blog/partial-authorization-balance-page";
