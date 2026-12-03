import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutReleaseDeclinesArticle } from "@/features/company/blog/checkout-release-declines-content";

export const metadata = articleMetadata(checkoutReleaseDeclinesArticle);
export { CheckoutReleaseDeclinesPage as default } from "@/features/company/blog/checkout-release-declines-page";
