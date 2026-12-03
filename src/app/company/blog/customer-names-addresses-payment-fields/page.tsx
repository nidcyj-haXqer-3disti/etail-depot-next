import { articleMetadata } from "@/features/company/blog/metadata";
import { customerFieldMappingArticle } from "@/features/company/blog/customer-field-mapping-content";

export const metadata = articleMetadata(customerFieldMappingArticle);
export { CustomerFieldMappingPage as default } from "@/features/company/blog/customer-field-mapping-page";
