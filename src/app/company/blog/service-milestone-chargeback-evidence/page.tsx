import { articleMetadata } from "@/features/company/blog/metadata";
import { serviceStageEvidenceArticle } from "@/features/company/blog/service-stage-evidence-content";

export const metadata = articleMetadata(serviceStageEvidenceArticle);
export { ServiceStageEvidencePage as default } from "@/features/company/blog/service-stage-evidence-page";
