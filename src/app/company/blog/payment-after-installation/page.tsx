import { articleMetadata } from "@/features/company/blog/metadata";
import { installationCaptureArticle } from "@/features/company/blog/installation-capture-content";

export const metadata = articleMetadata(installationCaptureArticle);
export { InstallationCapturePage as default } from "@/features/company/blog/installation-capture-page";
