import { articleMetadata } from "@/features/company/blog/metadata";
import { headlessShopifyRouteArticle } from "@/features/company/blog/headless-shopify-route-content";

export const metadata = articleMetadata(headlessShopifyRouteArticle);
export { HeadlessShopifyRoutePage as default } from "@/features/company/blog/headless-shopify-route-page";
