import { recoveryOfferExpiryArticle } from "./recovery-offer-expiry-content";
import { scarceCartReservationArticle } from "./scarce-cart-reservation-content";
import { deliveryDateCommitmentArticle } from "./delivery-date-commitment-content";
import { pickupOrderEconomicsArticle } from "./pickup-order-economics-content";
import { giftOrderPrivacyArticle } from "./gift-order-privacy-content";
import { purchaseReturnTermsArticle } from "./purchase-return-terms-content";
import { orderReviewDetailsArticle } from "./order-review-details-content";
import { taxEstimateClarityArticle } from "./tax-estimate-clarity-content";
import { bulkyDeliveryPromiseArticle } from "./bulky-delivery-promise-content";
import { cardFieldFeedbackArticle } from "./card-field-feedback-content";
import { promotionOrderReviewArticle } from "./promotion-order-review-content";

export const checkoutPromisesArticles = [
  recoveryOfferExpiryArticle,
  scarceCartReservationArticle,
  deliveryDateCommitmentArticle,
  pickupOrderEconomicsArticle,
  giftOrderPrivacyArticle,
  purchaseReturnTermsArticle,
  orderReviewDetailsArticle,
  taxEstimateClarityArticle,
  bulkyDeliveryPromiseArticle,
  cardFieldFeedbackArticle,
  promotionOrderReviewArticle,
] as const;
