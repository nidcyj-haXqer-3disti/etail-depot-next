import { articleMetadata } from "@/features/company/blog/metadata";
import { customCancellationBalanceArticle } from "@/features/company/blog/custom-cancellation-balance-content";

export const metadata = articleMetadata(customCancellationBalanceArticle);
export { CustomCancellationBalancePage as default } from "@/features/company/blog/custom-cancellation-balance-page";
