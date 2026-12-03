import { articleMetadata } from "@/features/company/blog/metadata";
import { networkInquiryRecordArticle } from "@/features/company/blog/network-inquiry-record-content";

export const metadata = articleMetadata(networkInquiryRecordArticle);
export { NetworkInquiryRecordPage as default } from "@/features/company/blog/network-inquiry-record-page";
