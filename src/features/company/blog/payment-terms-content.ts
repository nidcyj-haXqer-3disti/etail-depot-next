import type { BlogArticle } from "./content";

/** Archive G0541, adapted around the commercial choices behind payment terms and their actual execution. */
export const paymentTermsArticle: BlogArticle = {
  path: "/company/blog/payment-terms-and-conditions",
  title: "Payment terms change the value of the deal",
  description: "Write payment terms that make the amount, due date and collection method clear. Consider cash flow, early payment discounts and permission to charge later.",
  summary: "Agreeing the price leaves another decision open: who carries the cost while the work is being done? Payment terms deserve attention before the invoice goes out.",
  searchTitle: "How to write payment terms and conditions",
  relatedPaths: ["/company/blog/contract-invoices", "/company/blog/set-up-recurring-invoices"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [],
  sources: [
    { label: "US Small Business Administration: Payment terms and the cash flow gap", href: "https://www.sba.gov/blog/2016/2016-09/how-net-30-accounts-help-conserve-business-cash-flow/" },
    { label: "UK Small Business Commissioner: A reported case involving a missing due date", href: "https://www.smallbusinesscommissioner.gov.uk/help-and-guidance/all-advice/a-guide-for-effective-invoicing/" },
    { label: "Stripe: Invoice payment terms and accepted methods", href: "https://docs.stripe.com/invoicing/customize" },
    { label: "Stripe: Permission to save and charge payment methods later", href: "https://docs.stripe.com/payments/save-and-reuse" },
  ],
};
