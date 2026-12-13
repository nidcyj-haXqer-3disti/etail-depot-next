import { publicPageMetadata } from "@/shared/seo/metadata";
import { publicPageJsonLd } from "@/shared/seo/structured-data-builders";
import { pageDetails as homeDetails } from "@/features/home/metadata";

export const pageDetails = {
  title: "Trolleys for Agents | Merchant Setup and Payment Guidance",
  description: "Plan a provider switch, another store or checkout after approval with Trolleys, Etail Depot’s merchant payment service. Get steps and source guides.",
} as const;
export const metadata = publicPageMetadata("/agents", pageDetails);
export const pageJsonLd = () => publicPageJsonLd("/agents", pageDetails, homeDetails.description, "For agents");
