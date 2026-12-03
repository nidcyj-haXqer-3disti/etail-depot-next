import { articleMetadata } from "@/features/company/blog/metadata";
import { cancellationChargeEvidenceArticle } from "@/features/company/blog/cancellation-charge-evidence-content";

export const metadata = articleMetadata(cancellationChargeEvidenceArticle);
export { CancellationChargeEvidencePage as default } from "@/features/company/blog/cancellation-charge-evidence-page";
