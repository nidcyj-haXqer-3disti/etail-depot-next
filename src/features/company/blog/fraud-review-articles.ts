import { unusualOrderReleaseArticle } from "./unusual-order-release-content";
import { changedDeliveryReviewArticle } from "./changed-delivery-review-content";
import { businessPurchaseAuthorityArticle } from "./business-purchase-authority-content";
import { cardTestingResponseArticle } from "./card-testing-response-content";

export const fraudReviewArticles = [
  unusualOrderReleaseArticle,
  changedDeliveryReviewArticle,
  businessPurchaseAuthorityArticle,
  cardTestingResponseArticle,
] as const;
