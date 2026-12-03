import { achIntendedAccountArticle } from "./ach-intended-account-content";
import { achVerificationEconomicsArticle } from "./ach-verification-economics-content";
import { achMicrodepositAbuseArticle } from "./ach-microdeposit-abuse-content";
import { achCorporateDebitBlockArticle } from "./ach-corporate-debit-block-content";
import { achDeliveryRecoveryArticle } from "./ach-delivery-recovery-content";
import { achCorrectionChoiceArticle } from "./ach-correction-choice-content";
import { achSinglePermissionArticle } from "./ach-single-permission-content";
import { achCollectionChangeArticle } from "./ach-collection-change-content";
import { achAuthorizationRecordArticle } from "./ach-authorization-record-content";
import { achPayerAuthorityArticle } from "./ach-payer-authority-content";
import { achSalesChannelArticle } from "./ach-sales-channel-content";
import { achVerificationRecoveryArticle } from "./ach-verification-recovery-content";
import { agentPurchaseAuthorityArticle } from "./agent-purchase-authority-content";
import { agentInstructionLimitsArticle } from "./agent-instruction-limits-content";
import { agentOrderRecoveryArticle } from "./agent-order-recovery-content";
import { agentStoreAccessArticle } from "./agent-store-access-content";
import { agentPurchaseSupportArticle } from "./agent-purchase-support-content";
import { agentMerchantReadinessArticle } from "./agent-merchant-readiness-content";
import { cashPricePromiseArticle } from "./cash-price-promise-content";
import { rentalReturnChargeArticle } from "./rental-return-charge-content";
import { networkInquiryRecordArticle } from "./network-inquiry-record-content";
import { readablePaymentPoliciesArticle } from "./readable-payment-policies-content";
import { substitutionChoiceArticle } from "./substitution-choice-content";
import { paymentExportBoundariesArticle } from "./payment-export-boundaries-content";
import { checkoutMeasurementDataArticle } from "./checkout-measurement-data-content";
import { customerPaymentRecordsArticle } from "./customer-payment-records-content";
import { purchaseDataReuseArticle } from "./purchase-data-reuse-content";
import { paymentReplyAiArticle } from "./payment-reply-ai-content";
import { cardRuleOwnershipArticle } from "./card-rule-ownership-content";
import { cardPurchaseMinimumArticle } from "./card-purchase-minimum-content";
import { customerFeePurposeArticle } from "./customer-fee-purpose-content";
import { pciValidationChoiceArticle } from "./pci-validation-choice-content";
import { pciDataFlowArticle } from "./pci-data-flow-content";
import { pciScanRemediationArticle } from "./pci-scan-remediation-content";
import { pciEvidenceContinuityArticle } from "./pci-evidence-continuity-content";
import { receiptEmailDataArticle } from "./receipt-email-data-content";
import { checkoutSecurityRecoveryArticle } from "./checkout-security-recovery-content";
import { paymentIncidentAuthorityArticle } from "./payment-incident-authority-content";
import { paymentIncidentCustomerMessageArticle } from "./payment-incident-customer-message-content";
import { paymentSecurityRecoveryCostArticle } from "./payment-security-recovery-cost-content";
import { paymentIncidentLearningArticle } from "./payment-incident-learning-content";
import { paymentSupportVerificationArticle } from "./payment-support-verification-content";
import { paymentDeviceCustodyArticle } from "./payment-device-custody-content";
import { paymentNetworkBoundaryArticle } from "./payment-network-boundary-content";
import { checkoutScriptPermissionsArticle } from "./checkout-script-permissions-content";
import { campaignCheckoutControlsArticle } from "./campaign-checkout-controls-content";
import { forgottenPaymentEntryArticle } from "./forgotten-payment-entry-content";
import { merchantStaffAccessArticle } from "./merchant-staff-access-content";
import { merchantAccessRecoveryArticle } from "./merchant-access-recovery-content";

export const paymentSecurityArticles = [
  campaignCheckoutControlsArticle,
  forgottenPaymentEntryArticle,
  merchantStaffAccessArticle,
  merchantAccessRecoveryArticle,
  paymentSupportVerificationArticle,
  paymentDeviceCustodyArticle,
  paymentNetworkBoundaryArticle,
  checkoutScriptPermissionsArticle,
  checkoutSecurityRecoveryArticle,
  paymentIncidentAuthorityArticle,
  paymentIncidentCustomerMessageArticle,
  paymentSecurityRecoveryCostArticle,
  paymentIncidentLearningArticle,
  pciValidationChoiceArticle,
  pciDataFlowArticle,
  pciScanRemediationArticle,
  pciEvidenceContinuityArticle,
  receiptEmailDataArticle,
  paymentExportBoundariesArticle,
  checkoutMeasurementDataArticle,
  customerPaymentRecordsArticle,
  purchaseDataReuseArticle,
  paymentReplyAiArticle,
  cardRuleOwnershipArticle,
  cardPurchaseMinimumArticle,
  customerFeePurposeArticle,
  cashPricePromiseArticle,
  rentalReturnChargeArticle,
  networkInquiryRecordArticle,
  readablePaymentPoliciesArticle,
  substitutionChoiceArticle,
  agentPurchaseAuthorityArticle,
  agentInstructionLimitsArticle,
  agentOrderRecoveryArticle,
  agentStoreAccessArticle,
  agentPurchaseSupportArticle,
  agentMerchantReadinessArticle,
  achSinglePermissionArticle,
  achCollectionChangeArticle,
  achAuthorizationRecordArticle,
  achPayerAuthorityArticle,
  achSalesChannelArticle,
  achVerificationRecoveryArticle,
  achIntendedAccountArticle,
  achVerificationEconomicsArticle,
  achMicrodepositAbuseArticle,
  achCorporateDebitBlockArticle,
  achDeliveryRecoveryArticle,
  achCorrectionChoiceArticle,
] as const;
