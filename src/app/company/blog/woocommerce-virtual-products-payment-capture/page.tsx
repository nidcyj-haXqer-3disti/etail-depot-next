import { articleMetadata } from "@/features/company/blog/metadata";
import { wooVirtualOrderCaptureArticle } from "@/features/company/blog/woo-virtual-order-capture-content";

export const metadata = articleMetadata(wooVirtualOrderCaptureArticle);
export { WooVirtualOrderCapturePage as default } from "@/features/company/blog/woo-virtual-order-capture-page";
