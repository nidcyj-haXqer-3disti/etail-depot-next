import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutMeasurementDataArticle } from "@/features/company/blog/checkout-measurement-data-content";

export const metadata = articleMetadata(checkoutMeasurementDataArticle);
export { CheckoutMeasurementDataPage as default } from "@/features/company/blog/checkout-measurement-data-page";
