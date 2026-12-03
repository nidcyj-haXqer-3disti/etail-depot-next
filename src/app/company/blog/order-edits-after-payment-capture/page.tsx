import { articleMetadata } from "@/features/company/blog/metadata";
import { capturedOrderEditsArticle } from "@/features/company/blog/captured-order-edits-content";

export const metadata = articleMetadata(capturedOrderEditsArticle);
export { CapturedOrderEditsPage as default } from "@/features/company/blog/captured-order-edits-page";
