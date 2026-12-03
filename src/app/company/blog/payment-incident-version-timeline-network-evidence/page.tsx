import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentIncidentIdentityArticle } from "@/features/company/blog/payment-incident-identity-content";

export const metadata = articleMetadata(paymentIncidentIdentityArticle);
export { PaymentIncidentIdentityPage as default } from "@/features/company/blog/payment-incident-identity-page";
