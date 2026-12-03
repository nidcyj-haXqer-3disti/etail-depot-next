import { articleMetadata } from "@/features/company/blog/metadata";
import { pciScanRemediationArticle } from "@/features/company/blog/pci-scan-remediation-content";

export const metadata = articleMetadata(pciScanRemediationArticle);
export { PciScanRemediationPage as default } from "@/features/company/blog/pci-scan-remediation-page";
