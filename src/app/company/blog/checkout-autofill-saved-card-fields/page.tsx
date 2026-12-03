import { articleMetadata } from "@/features/company/blog/metadata";
import { checkoutAutofillArticle } from "@/features/company/blog/checkout-autofill-content";

export const metadata = articleMetadata(checkoutAutofillArticle);
export { CheckoutAutofillPage as default } from "@/features/company/blog/checkout-autofill-page";
