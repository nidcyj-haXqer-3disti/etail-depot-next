import { articleMetadata } from "@/features/company/blog/metadata";
import { cardTestingResponseArticle } from "@/features/company/blog/card-testing-response-content";

export const metadata = articleMetadata(cardTestingResponseArticle);
export { CardTestingResponsePage as default } from "@/features/company/blog/card-testing-response-page";
