import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutLaunchCoverageArticle } from "@/features/company/blog/checkout-launch-coverage-content";

export const metadata = articleMetadata(checkoutLaunchCoverageArticle);
export { CheckoutLaunchCoveragePage as default } from "@/features/company/blog/checkout-launch-coverage-page";
