import { articleMetadata } from "@/features/company/blog/metadata";
import { newAccountFundingArticle } from "@/features/company/blog/new-account-funding-content";

export const metadata = articleMetadata(newAccountFundingArticle);
export { NewAccountFundingPage as default } from "@/features/company/blog/new-account-funding-page";
