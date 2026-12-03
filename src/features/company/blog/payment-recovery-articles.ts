import { splitWarehousePaymentArticle } from "./split-warehouse-payment-content";
import { depositOrAuthorizationArticle } from "./deposit-or-authorization-content";
import { bankScreenshotSupportArticle } from "./bank-screenshot-support-content";
import { declineCustomerDignityArticle } from "./decline-customer-dignity-content";
import { invalidPaymentAmountArticle } from "./invalid-payment-amount-content";
import { verbalAuthorizationRecordArticle } from "./verbal-authorization-record-content";
import { issuerCallHandoffArticle } from "./issuer-call-handoff-content";

export const paymentRecoveryArticles = [
  splitWarehousePaymentArticle,
  depositOrAuthorizationArticle,
  bankScreenshotSupportArticle,
  declineCustomerDignityArticle,
  invalidPaymentAmountArticle,
  verbalAuthorizationRecordArticle,
  issuerCallHandoffArticle,
] as const;
