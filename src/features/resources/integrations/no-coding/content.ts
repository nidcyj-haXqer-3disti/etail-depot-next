import type { DocArticle } from "@/shared/ui/reading-guide/types";

export const noCodingArticle: DocArticle = {
  introduction: "Accept a payment with a link, website button or QR code. Set it up in your Cybersource Business Center, then let customers pay on its hosted checkout page. You do not need a website, API key or payment database for this flow.",
  prerequisites: [
    "An approved Trolleys merchant account with Pay by Link enabled.",
    "The Business Center Organization ID, username and password for the store taking the payment.",
    "An item or service name, price and currency to show customers.",
  ],
  sections: [
    { id: "open-business-center", title: "1. Open Pay by Link" },
    { id: "brand-checkout", title: "2. Set your checkout branding" },
    { id: "create-payment-link", title: "3. Create a payment link" },
    { id: "share-payment-link", title: "4. Share your checkout" },
    { id: "customer-checkout", title: "5. See what customers do" },
    { id: "check-payment", title: "6. Check the payment" },
  ],
};
