import { campaignCashGapArticle } from "./campaign-cash-gap-content";
import { payoutMinimumArticle } from "./payout-minimum-content";
import { separatePaymentFundingArticle } from "./separate-payment-funding-content";
import { giftCardCashTimingArticle } from "./gift-card-cash-timing-content";
import { payoutCommittedCashArticle } from "./payout-committed-cash-content";
import { negativeMerchantBalanceArticle } from "./negative-merchant-balance-content";
import { movingPayoutEstimateArticle } from "./moving-payout-estimate-content";

export const cashPlanningArticles = [
  campaignCashGapArticle,
  payoutMinimumArticle,
  separatePaymentFundingArticle,
  giftCardCashTimingArticle,
  payoutCommittedCashArticle,
  negativeMerchantBalanceArticle,
  movingPayoutEstimateArticle,
] as const;
