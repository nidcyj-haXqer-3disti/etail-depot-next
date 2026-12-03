import { partialAuthorizationBalanceArticle } from "./partial-authorization-balance-content";
import { negotiatedPriceRecoveryArticle } from "./negotiated-price-recovery-content";
import { approvalOrderValueMixArticle } from "./approval-order-value-mix-content";
import { checkoutReleaseDeclinesArticle } from "./checkout-release-declines-content";
import { differentCardRecoveryArticle } from "./different-card-recovery-content";
import { latePaymentOrderDecisionArticle } from "./late-payment-order-decision-content";
import { paymentOrderLinksArticle } from "./payment-order-links-content";

export const paymentOutcomesArticles = [
  partialAuthorizationBalanceArticle,
  negotiatedPriceRecoveryArticle,
  approvalOrderValueMixArticle,
  checkoutReleaseDeclinesArticle,
  differentCardRecoveryArticle,
  latePaymentOrderDecisionArticle,
  paymentOrderLinksArticle,
] as const;
