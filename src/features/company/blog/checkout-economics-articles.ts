import { cartAddonPickingArticle } from "./cart-addon-picking-content";
import { orderMinimumMarginArticle } from "./order-minimum-margin-content";
import { bundleReturnMarginArticle } from "./bundle-return-margin-content";
import { freeGiftCostArticle } from "./free-gift-cost-content";
import { cartDiscountShapeArticle } from "./cart-discount-shape-content";
import { giftWrapLaborArticle } from "./gift-wrap-labor-content";
import { expeditedUpgradeCostArticle } from "./expedited-upgrade-cost-content";
import { deliveryZoneIncentivesArticle } from "./delivery-zone-incentives-content";
import { bundleStockEconomicsArticle } from "./bundle-stock-economics-content";
import { shippingProgressArticle } from "./shipping-progress-content";
import { mobilePurchaseIntentArticle } from "./mobile-purchase-intent-content";
import { checkoutExperimentOrdersArticle } from "./checkout-experiment-orders-content";
import { buyerHistoryCheckoutArticle } from "./buyer-history-checkout-content";

export const checkoutEconomicsArticles = [
  cartAddonPickingArticle,
  orderMinimumMarginArticle,
  bundleReturnMarginArticle,
  freeGiftCostArticle,
  cartDiscountShapeArticle,
  giftWrapLaborArticle,
  expeditedUpgradeCostArticle,
  deliveryZoneIncentivesArticle,
  bundleStockEconomicsArticle,
  shippingProgressArticle,
  mobilePurchaseIntentArticle,
  checkoutExperimentOrdersArticle,
  buyerHistoryCheckoutArticle,
] as const;
