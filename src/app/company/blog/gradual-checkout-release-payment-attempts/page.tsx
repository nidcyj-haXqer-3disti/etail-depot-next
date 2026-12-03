import { articleMetadata } from "@/features/company/blog/metadata";
import { gradualCheckoutReleaseArticle } from "@/features/company/blog/gradual-checkout-release-content";

export const metadata = articleMetadata(gradualCheckoutReleaseArticle);
export { GradualCheckoutReleasePage as default } from "@/features/company/blog/gradual-checkout-release-page";
