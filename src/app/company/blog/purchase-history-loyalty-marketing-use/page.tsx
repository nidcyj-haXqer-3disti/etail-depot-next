import { articleMetadata } from "@/features/company/blog/metadata";
import { purchaseDataReuseArticle } from "@/features/company/blog/purchase-data-reuse-content";

export const metadata = articleMetadata(purchaseDataReuseArticle);
export { PurchaseDataReusePage as default } from "@/features/company/blog/purchase-data-reuse-page";
