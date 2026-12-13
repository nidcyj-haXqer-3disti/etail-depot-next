import { canonicalOrigin, publicPageModified, servicePageMetadata } from "@/shared/seo/metadata";

const path = "/resources/no-coding-integration";
export const pageDetails = {
  title: "Cybersource Pay by Link: No-code Setup Guide",
  description: "Create a Cybersource payment link for your approved Trolleys merchant account. Follow screenshots to set up checkout, share a link or QR code and check a payment.",
} as const;
export const metadata = servicePageMetadata(path, pageDetails);
export function noCodingJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org", "@type": "WebPage",
    "@id": canonicalOrigin + path + "#webpage", url: canonicalOrigin + path,
    name: pageDetails.title, description: pageDetails.description, inLanguage: "en-US",
    dateModified: publicPageModified(path),
    isPartOf: { "@id": canonicalOrigin + "/#website" },
    publisher: { "@id": canonicalOrigin + "/#organization" },
  });
}
