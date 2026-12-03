import { shopifyRoundingDifferenceArticle } from "./shopify-rounding-difference-content";
import { shopifyDraftPaymentRouteArticle } from "./shopify-draft-payment-route-content";
import { shopifyFulfillmentPaymentWaitArticle } from "./shopify-fulfillment-payment-wait-content";
import { shopifyCustomerAccountChangeArticle } from "./shopify-customer-account-change-content";
import { wooCheckoutCompatibilityArticle } from "./woo-checkout-compatibility-content";
import { wooHposOrderHistoryArticle } from "./woo-hpos-order-history-content";
import { wooCommerceCheckoutStateArticle } from "./woocommerce-checkout-state-content";
import { wooCommerceStagingIsolationArticle } from "./woocommerce-staging-isolation-content";

export const storeConnectionArticles = [
  shopifyRoundingDifferenceArticle,
  shopifyDraftPaymentRouteArticle,
  shopifyFulfillmentPaymentWaitArticle,
  shopifyCustomerAccountChangeArticle,
  wooCheckoutCompatibilityArticle,
  wooHposOrderHistoryArticle,
  wooCommerceCheckoutStateArticle,
  wooCommerceStagingIsolationArticle,
] as const;
