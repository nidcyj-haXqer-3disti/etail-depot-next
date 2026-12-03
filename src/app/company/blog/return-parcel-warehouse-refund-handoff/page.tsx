import { articleMetadata } from "@/features/company/blog/metadata";
import { returnReceivingHandoffArticle } from "@/features/company/blog/return-receiving-handoff-content";

export const metadata = articleMetadata(returnReceivingHandoffArticle);
export { ReturnReceivingHandoffPage as default } from "@/features/company/blog/return-receiving-handoff-page";
