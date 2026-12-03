import { reportingDayArticle } from "./reporting-day-content";

import { channelPaymentAttributionArticle } from "./channel-payment-attribution-content";
import { marketplaceDepositRecordsArticle } from "./marketplace-deposit-records-content";
import { paymentClearingHistoryArticle } from "./payment-clearing-history-content";

import { bookkeeperPaymentHandoffArticle } from "./bookkeeper-payment-handoff-content";
import { storeGrowthComparisonArticle } from "./store-growth-comparison-content";

export const reportComparisonArticles = [
  reportingDayArticle,
  channelPaymentAttributionArticle,
  marketplaceDepositRecordsArticle,
  paymentClearingHistoryArticle,
  bookkeeperPaymentHandoffArticle,
  storeGrowthComparisonArticle,
] as const;
