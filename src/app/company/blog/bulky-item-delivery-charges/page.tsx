import { articleMetadata } from "@/features/company/blog/metadata";
import { bulkyDeliveryPromiseArticle } from "@/features/company/blog/bulky-delivery-promise-content";

export const metadata = articleMetadata(bulkyDeliveryPromiseArticle);
export { BulkyDeliveryPromisePage as default } from "@/features/company/blog/bulky-delivery-promise-page";
