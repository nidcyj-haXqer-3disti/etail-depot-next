import { canonicalOrigin, publicPageModified, servicePageMetadata } from "@/shared/seo/metadata";

const path = "/resources/apple-pay-integration";
export const pageDetails = {
  title: "Apple Pay Setup with Cybersource Unified Checkout",
  description: "Set up Apple Pay for your Trolleys checkout. Follow the account, domain verification, session configuration and testing steps with your web team.",
} as const;
export const metadata = servicePageMetadata(path, pageDetails);
export function applePayJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org", "@type": "WebPage",
    "@id": canonicalOrigin + path + "#webpage", url: canonicalOrigin + path,
    name: pageDetails.title, description: pageDetails.description, inLanguage: "en-US",
    dateModified: publicPageModified(path),
    isPartOf: { "@id": canonicalOrigin + "/#website" },
    publisher: { "@id": canonicalOrigin + "/#organization" },
  });
}
