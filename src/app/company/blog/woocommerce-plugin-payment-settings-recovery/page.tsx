import { articleMetadata } from "@/features/company/blog/metadata";
import { wooUpdateRecoveryArticle } from "@/features/company/blog/woo-update-recovery-content";

export const metadata = articleMetadata(wooUpdateRecoveryArticle);
export { WooUpdateRecoveryPage as default } from "@/features/company/blog/woo-update-recovery-page";
