import { paymentFailureRehearsalArticle } from "./payment-failure-rehearsal-content";
import { lastItemConcurrencyArticle } from "./last-item-concurrency-content";
import { browserPaymentAcceptanceArticle } from "./browser-payment-acceptance-content";
import { checkoutCacheBoundaryArticle } from "./checkout-cache-boundary-content";
import { paymentConfigRotationArticle } from "./payment-config-rotation-content";
import { checkoutLaunchCoverageArticle } from "./checkout-launch-coverage-content";
import { nonchargingCheckoutMonitoringArticle } from "./noncharging-checkout-monitoring-content";

export const checkoutAcceptanceArticles = [
  paymentFailureRehearsalArticle,
  lastItemConcurrencyArticle,
  browserPaymentAcceptanceArticle,
  checkoutCacheBoundaryArticle,
  paymentConfigRotationArticle,
  checkoutLaunchCoverageArticle,
  nonchargingCheckoutMonitoringArticle,
] as const;
