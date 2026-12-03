import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutDependencyOwnershipArticle } from "@/features/company/blog/checkout-dependency-ownership-content";

export const metadata = articleMetadata(checkoutDependencyOwnershipArticle);
export { CheckoutDependencyOwnershipPage as default } from "@/features/company/blog/checkout-dependency-ownership-page";
