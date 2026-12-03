import { unfamiliarPayoutNameArticle } from "./unfamiliar-payout-name-content";
import { reserveGrowthArticle } from "./reserve-growth-content";
import { reserveMovementsArticle } from "./reserve-movements-content";
import { seasonalReserveReviewArticle } from "./seasonal-reserve-review-content";
import { reserveReviewDateArticle } from "./reserve-review-date-content";

export const reserveDecisionsArticles = [
  unfamiliarPayoutNameArticle,
  reserveGrowthArticle,
  reserveMovementsArticle,
  seasonalReserveReviewArticle,
  reserveReviewDateArticle,
] as const;
