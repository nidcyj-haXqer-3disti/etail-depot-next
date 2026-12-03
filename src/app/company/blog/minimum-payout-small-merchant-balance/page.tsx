import { articleMetadata } from "@/features/company/blog/metadata";
import { payoutMinimumArticle } from "@/features/company/blog/payout-minimum-content";

export const metadata = articleMetadata(payoutMinimumArticle);
export { PayoutMinimumPage as default } from "@/features/company/blog/payout-minimum-page";
