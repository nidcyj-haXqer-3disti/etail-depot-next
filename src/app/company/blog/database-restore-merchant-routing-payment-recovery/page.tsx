import { articleMetadata } from "@/features/company/blog/metadata";
import { restoredPaymentStateArticle } from "@/features/company/blog/restored-payment-state-content";

export const metadata = articleMetadata(restoredPaymentStateArticle);
export { RestoredPaymentStatePage as default } from "@/features/company/blog/restored-payment-state-page";
