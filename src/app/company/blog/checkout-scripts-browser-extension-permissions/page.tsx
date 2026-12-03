import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutScriptPermissionsArticle } from "@/features/company/blog/checkout-script-permissions-content";

export const metadata = articleMetadata(checkoutScriptPermissionsArticle);
export { CheckoutScriptPermissionsPage as default } from "@/features/company/blog/checkout-script-permissions-page";
