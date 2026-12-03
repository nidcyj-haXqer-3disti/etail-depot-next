import { articleMetadata } from "@/features/company/blog/metadata";
import { resumedPayoutBacklogArticle } from "@/features/company/blog/resumed-payout-backlog-content";

export const metadata = articleMetadata(resumedPayoutBacklogArticle);
export { ResumedPayoutBacklogPage as default } from "@/features/company/blog/resumed-payout-backlog-page";
