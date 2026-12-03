import { articleMetadata } from "@/features/company/blog/metadata";
import { customerPaymentRecordsArticle } from "@/features/company/blog/customer-payment-records-content";

export const metadata = articleMetadata(customerPaymentRecordsArticle);
export { CustomerPaymentRecordsPage as default } from "@/features/company/blog/customer-payment-records-page";
