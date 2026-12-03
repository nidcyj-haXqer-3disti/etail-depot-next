import { shopifyGatewayFitArticle } from "./shopify-gateway-fit-content";
import { shopifyStorefrontHandoffArticle } from "./shopify-storefront-handoff-content";
import { shopifyFinalAmountArticle } from "./shopify-final-amount-content";
import { headlessShopifyRouteArticle } from "./headless-shopify-route-content";
import { shopifyPaymentFailureEvidenceArticle } from "./shopify-payment-failure-evidence-content";
import { shopifyPaymentAppUpdateArticle } from "./shopify-payment-app-update-content";
import { shopifyPaymentButtonProvidersArticle } from "./shopify-payment-button-providers-content";

export const shopifyConnectionArticles = [
  shopifyGatewayFitArticle,
  shopifyStorefrontHandoffArticle,
  shopifyFinalAmountArticle,
  headlessShopifyRouteArticle,
  shopifyPaymentFailureEvidenceArticle,
  shopifyPaymentAppUpdateArticle,
  shopifyPaymentButtonProvidersArticle,
] as const;
