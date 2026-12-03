import { customCancellationBalanceArticle } from "./custom-cancellation-balance-content";
import { refundConversationArticle } from "./refund-conversation-content";
import { goodwillRemedyArticle } from "./goodwill-remedy-content";
import { returnFeedbackArticle } from "./return-feedback-content";
import { giftReturnRecordArticle } from "./gift-return-record-content";
import { returnRecoveryCostArticle } from "./return-recovery-cost-content";
import { returnDeadlineArticle } from "./return-deadline-content";
import { exchangeCommitmentArticle } from "./exchange-commitment-content";
import { bulkRefundReviewArticle } from "./bulk-refund-review-content";
import { returnReceivingHandoffArticle } from "./return-receiving-handoff-content";
import { refundStaffAuthorityArticle } from "./refund-staff-authority-content";
import { refundRequestIdentityArticle } from "./refund-request-identity-content";
import { accidentalRefundArticle } from "./accidental-refund-content";
import { recallRefundFundingArticle } from "./recall-refund-funding-content";

export const refundOperationsArticles = [
  refundStaffAuthorityArticle,
  refundRequestIdentityArticle,
  accidentalRefundArticle,
  recallRefundFundingArticle,
  bulkRefundReviewArticle,
  returnReceivingHandoffArticle,
  giftReturnRecordArticle,
  returnRecoveryCostArticle,
  returnDeadlineArticle,
  exchangeCommitmentArticle,
  customCancellationBalanceArticle,
  refundConversationArticle,
  goodwillRemedyArticle,
  returnFeedbackArticle,
] as const;
