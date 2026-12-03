import { articleMetadata } from "@/features/company/blog/metadata";
import { purchaseRecordEvidenceArticle } from "@/features/company/blog/purchase-record-evidence-content";

export const metadata = articleMetadata(purchaseRecordEvidenceArticle);
export { PurchaseRecordEvidencePage as default } from "@/features/company/blog/purchase-record-evidence-page";
