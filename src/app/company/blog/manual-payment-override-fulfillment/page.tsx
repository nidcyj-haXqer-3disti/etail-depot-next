import { articleMetadata } from "@/features/company/blog/metadata";
import { manualPaymentOverrideArticle } from "@/features/company/blog/manual-payment-override-content";

export const metadata = articleMetadata(manualPaymentOverrideArticle);
export { ManualPaymentOverridePage as default } from "@/features/company/blog/manual-payment-override-page";
