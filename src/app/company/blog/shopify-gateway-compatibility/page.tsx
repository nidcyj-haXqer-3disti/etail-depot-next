import { articleMetadata } from "@/features/company/blog/metadata";
import { shopifyGatewayFitArticle } from "@/features/company/blog/shopify-gateway-fit-content";

export const metadata = articleMetadata(shopifyGatewayFitArticle);
export { ShopifyGatewayFitPage as default } from "@/features/company/blog/shopify-gateway-fit-page";
