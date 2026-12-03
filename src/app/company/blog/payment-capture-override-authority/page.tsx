import { articleMetadata } from "@/features/company/blog/metadata";
import { captureOverrideAuthorityArticle } from "@/features/company/blog/capture-override-authority-content";

export const metadata = articleMetadata(captureOverrideAuthorityArticle);
export { CaptureOverrideAuthorityPage as default } from "@/features/company/blog/capture-override-authority-page";
