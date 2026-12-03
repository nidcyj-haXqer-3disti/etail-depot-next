import { articleMetadata } from "@/features/company/blog/metadata";
import { separatePaymentFundingArticle } from "@/features/company/blog/separate-payment-funding-content";

export const metadata = articleMetadata(separatePaymentFundingArticle);
export { SeparatePaymentFundingPage as default } from "@/features/company/blog/separate-payment-funding-page";
