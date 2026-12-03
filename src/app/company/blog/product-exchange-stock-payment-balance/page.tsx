import { articleMetadata } from "@/features/company/blog/metadata";
import { exchangeCommitmentArticle } from "@/features/company/blog/exchange-commitment-content";

export const metadata = articleMetadata(exchangeCommitmentArticle);
export { ExchangeCommitmentPage as default } from "@/features/company/blog/exchange-commitment-page";
