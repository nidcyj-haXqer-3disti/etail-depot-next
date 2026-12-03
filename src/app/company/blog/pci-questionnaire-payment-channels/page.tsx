import { articleMetadata } from "@/features/company/blog/metadata";
import { pciValidationChoiceArticle } from "@/features/company/blog/pci-validation-choice-content";

export const metadata = articleMetadata(pciValidationChoiceArticle);
export { PciValidationChoicePage as default } from "@/features/company/blog/pci-validation-choice-page";
