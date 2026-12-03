import { articleMetadata } from "@/features/company/blog/metadata";
import { pciDataFlowArticle } from "@/features/company/blog/pci-data-flow-content";

export const metadata = articleMetadata(pciDataFlowArticle);
export { PciDataFlowPage as default } from "@/features/company/blog/pci-data-flow-page";
