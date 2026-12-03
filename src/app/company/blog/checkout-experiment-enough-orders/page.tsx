import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutExperimentOrdersArticle } from "@/features/company/blog/checkout-experiment-orders-content";

export const metadata = articleMetadata(checkoutExperimentOrdersArticle);
export { CheckoutExperimentOrdersPage as default } from "@/features/company/blog/checkout-experiment-orders-page";
