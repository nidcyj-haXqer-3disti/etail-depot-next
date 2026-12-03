import { checkoutAutofillArticle } from "./checkout-autofill-content";
import { gradualCheckoutReleaseArticle } from "./gradual-checkout-release-content";
import { paymentSdkUpgradeArticle } from "./payment-sdk-upgrade-content";
import { paymentIncidentIdentityArticle } from "./payment-incident-identity-content";
import { restoredPaymentStateArticle } from "./restored-payment-state-content";
import { checkoutDependencyOwnershipArticle } from "./checkout-dependency-ownership-content";
import { paymentCodeRetirementArticle } from "./payment-code-retirement-content";

export const checkoutMaintenanceArticles = [
  checkoutAutofillArticle,
  gradualCheckoutReleaseArticle,
  paymentSdkUpgradeArticle,
  paymentIncidentIdentityArticle,
  restoredPaymentStateArticle,
  checkoutDependencyOwnershipArticle,
  paymentCodeRetirementArticle,
] as const;
