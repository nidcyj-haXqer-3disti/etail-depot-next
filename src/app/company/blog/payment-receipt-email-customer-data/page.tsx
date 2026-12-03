import { articleMetadata } from "@/features/company/blog/metadata";
import { receiptEmailDataArticle } from "@/features/company/blog/receipt-email-data-content";

export const metadata = articleMetadata(receiptEmailDataArticle);
export { ReceiptEmailDataPage as default } from "@/features/company/blog/receipt-email-data-page";
