import { manualPaymentOverrideArticle } from "./manual-payment-override-content";
import { storeCreditCardOrderArticle } from "./store-credit-card-order-content";
import { wrongChargeValueArticle } from "./wrong-charge-value-content";
import { warehouseOutagePaymentRecoveryArticle } from "./warehouse-outage-payment-recovery-content";
import { dailyPaymentExceptionReviewArticle } from "./daily-payment-exception-review-content";

export const orderExceptionArticles = [
  manualPaymentOverrideArticle,
  storeCreditCardOrderArticle,
  wrongChargeValueArticle,
  warehouseOutagePaymentRecoveryArticle,
  dailyPaymentExceptionReviewArticle,
] as const;
