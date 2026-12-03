import { articleMetadata } from "@/features/company/blog/metadata";
import { payoutCommittedCashArticle } from "@/features/company/blog/payout-committed-cash-content";

export const metadata = articleMetadata(payoutCommittedCashArticle);
export { PayoutCommittedCashPage as default } from "@/features/company/blog/payout-committed-cash-page";
