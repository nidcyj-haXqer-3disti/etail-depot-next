import { articleMetadata } from "@/features/company/blog/metadata";
import { disputeSubmissionFailureArticle } from "@/features/company/blog/dispute-submission-failure-content";

export const metadata = articleMetadata(disputeSubmissionFailureArticle);
export { DisputeSubmissionFailurePage as default } from "@/features/company/blog/dispute-submission-failure-page";
