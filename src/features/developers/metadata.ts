import { servicePageMetadata,canonicalOrigin,publicPageModified } from "@/shared/seo/metadata";
import { DEVELOPER_PAGES,type DeveloperSlug } from "@/shared/site/developer-paths";
const descriptions = {
  "getting-started": "Connect your approved Trolleys merchant account to Shopify, WooCommerce or a custom website. Confirm gateway access, follow your setup guide and test before launch.",
  "api-reference": "Build a custom Cybersource checkout for your Trolleys merchant account: sessions, hosted fields, verified order results, notifications and payment recovery.",
  "webhooks": "Connect Cybersource payment notifications with your implementation team. Verify deliveries, save receipts and recover missing results without duplicate order actions.",
  "developer-tools": "Find Cybersource SDKs and test tools, resolve DUPLICATE_REQUEST errors, troubleshoot checkout and prepare a Trolleys integration support request.",
  "testing": "Test Cybersource checkout outcomes, wallets and recovery. Record the evidence, verify the approved live connection and prepare your team for launch.",
  "sdks": "Etail SDKs, installation instructions and code examples will be available here.",
  "changelog": "Updates to Etail APIs and developer tools will be published here.",
  "api-status": "Availability and incident updates will appear here when Etail API services launch."
} as const;
const searchTitles: Partial<Record<DeveloperSlug,string>> = {
  "getting-started": "Connect Your Merchant Account to Online Checkout",
  "api-reference": "Cybersource Unified Checkout Integration",
  "webhooks": "Cybersource Payment Notifications and Webhooks",
  "testing": "Cybersource Checkout Testing and Launch Checks",
  "developer-tools": "Cybersource SDKs and Checkout Integration Tools",
};
export const developerPageDetails = Object.fromEntries(DEVELOPER_PAGES.map(page=>[page.href,{title:searchTitles[page.slug] ?? page.label,description:descriptions[page.slug]}])) as Record<`/developers/${DeveloperSlug}`,{title:string;description:string}>;
export function developerMetadata(slug:DeveloperSlug){return servicePageMetadata(`/developers/${slug}`,developerPageDetails[`/developers/${slug}`]);}
export function developerJsonLd(slug:DeveloperSlug){
 const path=`/developers/${slug}`;const details=developerPageDetails[path as keyof typeof developerPageDetails];const url=canonicalOrigin+path;
 return JSON.stringify({"@context":"https://schema.org","@type":"WebPage","@id":url+"#webpage",url,name:details.title,description:details.description,inLanguage:"en-US",dateModified:publicPageModified(path),isPartOf:{"@id":canonicalOrigin+"/#website"},publisher:{"@id":canonicalOrigin+"/#organization"}}).replace(/</g,"\\u003c");
}
