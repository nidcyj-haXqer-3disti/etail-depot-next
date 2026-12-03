import { articleMetadata } from "@/features/company/blog/metadata";
import { browserPaymentAcceptanceArticle } from "@/features/company/blog/browser-payment-acceptance-content";

export const metadata = articleMetadata(browserPaymentAcceptanceArticle);
export { BrowserPaymentAcceptancePage as default } from "@/features/company/blog/browser-payment-acceptance-page";
