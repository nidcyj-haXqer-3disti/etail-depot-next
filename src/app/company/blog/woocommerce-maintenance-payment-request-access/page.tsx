import { articleMetadata } from "@/features/company/blog/metadata";
import { wooMaintenanceAccessArticle } from "@/features/company/blog/woo-maintenance-access-content";

export const metadata = articleMetadata(wooMaintenanceAccessArticle);
export { WooMaintenanceAccessPage as default } from "@/features/company/blog/woo-maintenance-access-page";
