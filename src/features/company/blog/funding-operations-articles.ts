import { batchTimeChangeArticle } from "./batch-time-change-content";
import { holidayFundingWeekArticle } from "./holiday-funding-week-content";
import { terminalCloseoutHandoffArticle } from "./terminal-closeout-handoff-content";
import { lateTipAdjustmentsArticle } from "./late-tip-adjustments-content";
import { changedPayoutBankArticle } from "./changed-payout-bank-content";

export const fundingOperationsArticles = [
  batchTimeChangeArticle,
  holidayFundingWeekArticle,
  terminalCloseoutHandoffArticle,
  lateTipAdjustmentsArticle,
  changedPayoutBankArticle,
] as const;
