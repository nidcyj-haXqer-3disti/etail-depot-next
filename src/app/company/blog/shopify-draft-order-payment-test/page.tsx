import { articleMetadata } from "@/features/company/blog/metadata";
import { shopifyDraftPaymentRouteArticle } from "@/features/company/blog/shopify-draft-payment-route-content";

export const metadata = articleMetadata(shopifyDraftPaymentRouteArticle);
export { ShopifyDraftPaymentRoutePage as default } from "@/features/company/blog/shopify-draft-payment-route-page";
