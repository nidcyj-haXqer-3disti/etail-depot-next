import { resumedPayoutBacklogArticle } from "./resumed-payout-backlog-content";
import { newAccountFundingArticle } from "./new-account-funding-content";
import { payoutReversalCreditArticle } from "./payout-reversal-credit-content";

export const fundingContinuityArticles = [
  resumedPayoutBacklogArticle,
  newAccountFundingArticle,
  payoutReversalCreditArticle,
] as const;
