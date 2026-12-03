import { articleMetadata } from "@/features/company/blog/metadata";
import { wooCheckoutMaintenanceArticle } from "@/features/company/blog/woo-checkout-maintenance-content";

export const metadata = articleMetadata(wooCheckoutMaintenanceArticle);
export { WooCheckoutMaintenancePage as default } from "@/features/company/blog/woo-checkout-maintenance-page";
