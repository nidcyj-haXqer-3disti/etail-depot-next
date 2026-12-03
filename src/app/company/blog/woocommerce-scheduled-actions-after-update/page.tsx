import { articleMetadata } from "@/features/company/blog/metadata";
import { wooScheduledWorkArticle } from "@/features/company/blog/woo-scheduled-work-content";

export const metadata = articleMetadata(wooScheduledWorkArticle);
export { WooScheduledWorkPage as default } from "@/features/company/blog/woo-scheduled-work-page";
