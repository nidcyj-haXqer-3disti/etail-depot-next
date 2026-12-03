import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentIncidentCustomerMessageArticle } from "@/features/company/blog/payment-incident-customer-message-content";

export const metadata = articleMetadata(paymentIncidentCustomerMessageArticle);
export { PaymentIncidentCustomerMessagePage as default } from "@/features/company/blog/payment-incident-customer-message-page";
