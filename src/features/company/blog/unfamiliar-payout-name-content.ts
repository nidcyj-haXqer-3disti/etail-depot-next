import type { BlogArticle } from "./content";

export const unfamiliarPayoutNameArticle: BlogArticle = {
  path: "/company/blog/unfamiliar-merchant-payout-bank-description",
  title: "The deposit arrived under a name you did not expect",
  description: "A changed bank description can make a familiar merchant payout hard to recognize. Connect the credit to its payout record before changing your bookkeeping rules.",
  summary: "The money may be in the bank while the payout still looks missing in your books. Resolve the transfer’s identity, preserve the account reference and check what your matching rule actually uses.",
  searchTitle: "Unfamiliar Merchant Payout Descriptions on Your Bank Statement",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-settlement-and-payouts", "/company/blog/bank-reconciliation-statement"],
  sections: [
    { id: "identify-the-credit", title: "Identify the credit before assigning it" },
    { id: "follow-the-reference", title: "Follow the reference through the name change" },
    { id: "repair-the-match", title: "Repair the match without inventing another sale" },
  ],
  sources: [
    { label: "Stripe: Bank display limitations for payout descriptions", href: "https://docs.stripe.com/api/payouts/create" },
    { label: "Adyen: Merchant payout references and settlement records", href: "https://docs.adyen.com/reporting/settlement-reconciliation/transaction-level/settlement-details-report/" },
    { label: "Federal Reserve: Information used to investigate an ACH payment", href: "https://www.frbservices.org/resources/financial-services/fedach-services-resources/exception-resolution-service-quick-reference-guide-qrg/exception-resolution-service-case-types/payment-trace-request-ptr/" },
    { label: "FBI: Independently verifying payment requests", href: "https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise" },
  ],
};
