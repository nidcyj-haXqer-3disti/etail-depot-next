import { wooCheckoutMaintenanceArticle } from "./woo-checkout-maintenance-content";
import { wooScheduledWorkArticle } from "./woo-scheduled-work-content";
import { wooPaymentAddressChangeArticle } from "./woo-payment-address-change-content";
import { wooPurchaseFieldsArticle } from "./woo-purchase-fields-content";
import { wooUpdateRecoveryArticle } from "./woo-update-recovery-content";
import { wooExistingOrderPaymentArticle } from "./woo-existing-order-payment-content";
import { wooVirtualOrderCaptureArticle } from "./woo-virtual-order-capture-content";

export const wooStoreOperationsArticles = [
  wooCheckoutMaintenanceArticle,
  wooScheduledWorkArticle,
  wooPaymentAddressChangeArticle,
  wooPurchaseFieldsArticle,
  wooUpdateRecoveryArticle,
  wooExistingOrderPaymentArticle,
  wooVirtualOrderCaptureArticle,
] as const;
