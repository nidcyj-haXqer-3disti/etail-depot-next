import { articleMetadata } from "@/features/company/blog/metadata";
import { issuerCallHandoffArticle } from "@/features/company/blog/issuer-call-handoff-content";

export const metadata = articleMetadata(issuerCallHandoffArticle);
export { IssuerCallHandoffPage as default } from "@/features/company/blog/issuer-call-handoff-page";
