import { articleMetadata } from "@/features/company/blog/metadata";
import { reportingDayArticle } from "@/features/company/blog/reporting-day-content";

export const metadata = articleMetadata(reportingDayArticle);
export { ReportingDayPage as default } from "@/features/company/blog/reporting-day-page";
