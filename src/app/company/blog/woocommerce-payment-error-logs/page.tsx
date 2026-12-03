import { articleMetadata } from "@/features/company/blog/metadata";
import { wooIncidentEvidenceArticle } from "@/features/company/blog/woo-incident-evidence-content";

export const metadata = articleMetadata(wooIncidentEvidenceArticle);
export { WooIncidentEvidencePage as default } from "@/features/company/blog/woo-incident-evidence-page";
