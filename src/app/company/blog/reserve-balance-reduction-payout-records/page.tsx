import { articleMetadata } from "@/features/company/blog/metadata";
import { reserveMovementsArticle } from "@/features/company/blog/reserve-movements-content";

export const metadata = articleMetadata(reserveMovementsArticle);
export { ReserveMovementsPage as default } from "@/features/company/blog/reserve-movements-page";
