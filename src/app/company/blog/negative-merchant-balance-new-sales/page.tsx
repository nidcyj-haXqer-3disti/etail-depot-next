import { articleMetadata } from "@/features/company/blog/metadata";
import { negativeMerchantBalanceArticle } from "@/features/company/blog/negative-merchant-balance-content";

export const metadata = articleMetadata(negativeMerchantBalanceArticle);
export { NegativeMerchantBalancePage as default } from "@/features/company/blog/negative-merchant-balance-page";
