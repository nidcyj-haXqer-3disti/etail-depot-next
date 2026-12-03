import { articleMetadata } from "@/features/company/blog/metadata";
import { microformDeploymentAcceptanceArticle } from "@/features/company/blog/microform-deployment-acceptance-content";

export const metadata = articleMetadata(microformDeploymentAcceptanceArticle);
export { MicroformDeploymentAcceptancePage as default } from "@/features/company/blog/microform-deployment-acceptance-page";
