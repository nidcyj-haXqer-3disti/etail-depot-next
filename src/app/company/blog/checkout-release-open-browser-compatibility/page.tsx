import { articleMetadata } from "@/features/company/blog/metadata";
import { openCheckoutReleaseArticle } from "@/features/company/blog/open-checkout-release-content";

export const metadata = articleMetadata(openCheckoutReleaseArticle);
export { OpenCheckoutReleasePage as default } from "@/features/company/blog/open-checkout-release-page";
