import { articleMetadata } from "@/features/company/blog/metadata";
import { captureAfterShipmentArticle } from "@/features/company/blog/capture-after-shipment-content";

export const metadata = articleMetadata(captureAfterShipmentArticle);
export { CaptureAfterShipmentPage as default } from "@/features/company/blog/capture-after-shipment-page";
