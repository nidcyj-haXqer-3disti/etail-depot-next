import { articleMetadata } from "@/features/company/blog/metadata";
import { unusualOrderReleaseArticle } from "@/features/company/blog/unusual-order-release-content";

export const metadata = articleMetadata(unusualOrderReleaseArticle);
export { UnusualOrderReleasePage as default } from "@/features/company/blog/unusual-order-release-page";
