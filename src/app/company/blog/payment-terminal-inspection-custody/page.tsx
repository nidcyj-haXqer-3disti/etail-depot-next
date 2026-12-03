import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentDeviceCustodyArticle } from "@/features/company/blog/payment-device-custody-content";

export const metadata = articleMetadata(paymentDeviceCustodyArticle);
export { PaymentDeviceCustodyPage as default } from "@/features/company/blog/payment-device-custody-page";
