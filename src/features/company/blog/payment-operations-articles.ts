import { backorderAuthorizationArticle } from "./backorder-authorization-content";
import { replacementCardHoldsArticle } from "./replacement-card-holds-content";
import { captureAfterShipmentArticle } from "./capture-after-shipment-content";
import { captureOverrideAuthorityArticle } from "./capture-override-authority-content";
import { uncollectedPickupArticle } from "./uncollected-pickup-content";
import { installationCaptureArticle } from "./installation-capture-content";
import { weightedGoodsPaymentArticle } from "./weighted-goods-payment-content";
import { capturedOrderEditsArticle } from "./captured-order-edits-content";
import { cancellationPaymentResultArticle } from "./cancellation-payment-result-content";
import { customizationCaptureReviewArticle } from "./customization-capture-review-content";

export const paymentOperationsArticles = [
  backorderAuthorizationArticle,
  replacementCardHoldsArticle,
  captureAfterShipmentArticle,
  captureOverrideAuthorityArticle,
  uncollectedPickupArticle,
  installationCaptureArticle,
  weightedGoodsPaymentArticle,
  capturedOrderEditsArticle,
  cancellationPaymentResultArticle,
  customizationCaptureReviewArticle,
] as const;
