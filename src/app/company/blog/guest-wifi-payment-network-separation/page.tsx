import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentNetworkBoundaryArticle } from "@/features/company/blog/payment-network-boundary-content";

export const metadata = articleMetadata(paymentNetworkBoundaryArticle);
export { PaymentNetworkBoundaryPage as default } from "@/features/company/blog/payment-network-boundary-page";
