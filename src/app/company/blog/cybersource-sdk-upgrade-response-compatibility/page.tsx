import { articleMetadata } from "@/features/company/blog/metadata";
import { paymentSdkUpgradeArticle } from "@/features/company/blog/payment-sdk-upgrade-content";

export const metadata = articleMetadata(paymentSdkUpgradeArticle);
export { PaymentSdkUpgradePage as default } from "@/features/company/blog/payment-sdk-upgrade-page";
