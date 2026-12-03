import { localPaymentSaveFailureArticle } from "./local-payment-save-failure-content";
import { submittedOrderVersionArticle } from "./submitted-order-version-content";
import { customerFieldMappingArticle } from "./customer-field-mapping-content";
import { detailedPaymentDataArticle } from "./detailed-payment-data-content";
import { paymentReferenceIdentityArticle } from "./payment-reference-identity-content";
import { openCheckoutReleaseArticle } from "./open-checkout-release-content";

export const paymentDataArticles = [
  localPaymentSaveFailureArticle,
  submittedOrderVersionArticle,
  customerFieldMappingArticle,
  detailedPaymentDataArticle,
  paymentReferenceIdentityArticle,
  openCheckoutReleaseArticle,
] as const;
