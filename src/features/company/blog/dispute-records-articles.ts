import { disputeCustomerConversationArticle } from "./dispute-customer-conversation-content";
import { disputeResultHandoffArticle } from "./dispute-result-handoff-content";
import { disputeLessonsArticle } from "./dispute-lessons-content";
import { disputeVendorOversightArticle } from "./dispute-vendor-oversight-content";
import { disputeSubmissionFailureArticle } from "./dispute-submission-failure-content";
import { paidByOtherMeansArticle } from "./paid-by-other-means-content";
import { cancellationChargeEvidenceArticle } from "./cancellation-charge-evidence-content";
import { repairReplacementEvidenceArticle } from "./repair-replacement-evidence-content";
import { digitalAccessEvidenceArticle } from "./digital-access-evidence-content";
import { disputeNoticeOwnershipArticle } from "./dispute-notice-ownership-content";
import { purchaseRecordEvidenceArticle } from "./purchase-record-evidence-content";
import { serviceStageEvidenceArticle } from "./service-stage-evidence-content";

export const disputeRecordsArticles = [
  disputeNoticeOwnershipArticle,
  purchaseRecordEvidenceArticle,
  serviceStageEvidenceArticle,
  repairReplacementEvidenceArticle,
  digitalAccessEvidenceArticle,
  disputeSubmissionFailureArticle,
  paidByOtherMeansArticle,
  cancellationChargeEvidenceArticle,
  disputeCustomerConversationArticle,
  disputeResultHandoffArticle,
  disputeLessonsArticle,
  disputeVendorOversightArticle,
] as const;
