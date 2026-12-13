import { publicPageMetadata } from "@/shared/seo/metadata";

export const pageDetails = { title: "Merchant Services and Credit Card Processing", description: "Explore Trolleys merchant services from Etail Depot: card and ACH payments, account setup, online checkout, refunds and merchant payout reporting." } as const;
export const metadata = publicPageMetadata("/services/merchant-services", pageDetails);
import { publicPageJsonLd } from "@/shared/seo/structured-data-builders";
import { pageDetails as homeDetails } from "@/features/home/metadata";
import { serviceLabels } from "@/shared/site/service-language";
export const pageJsonLd = () => publicPageJsonLd("/services/merchant-services", pageDetails, homeDetails.description, serviceLabels.payments);
