import { articleMetadata } from "@/features/company/blog/metadata";
import { deliveryDateCommitmentArticle } from "@/features/company/blog/delivery-date-commitment-content";

export const metadata = articleMetadata(deliveryDateCommitmentArticle);
export { DeliveryDateCommitmentPage as default } from "@/features/company/blog/delivery-date-commitment-page";
