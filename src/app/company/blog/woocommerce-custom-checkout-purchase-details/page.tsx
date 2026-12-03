import { articleMetadata } from "@/features/company/blog/metadata";
import { wooPurchaseFieldsArticle } from "@/features/company/blog/woo-purchase-fields-content";

export const metadata = articleMetadata(wooPurchaseFieldsArticle);
export { WooPurchaseFieldsPage as default } from "@/features/company/blog/woo-purchase-fields-page";
