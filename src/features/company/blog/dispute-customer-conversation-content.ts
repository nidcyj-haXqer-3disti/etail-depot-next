import type { BlogArticle } from "./content";

export const disputeCustomerConversationArticle: BlogArticle = {
  path: "/company/blog/customer-communication-during-chargeback",
  title: "A chargeback should not end the conversation",
  description: "Keep customer communication clear during a chargeback. Coordinate promised remedies with the payment team, explain verified facts and follow the formal case separately.",
  summary: "Support promised a refund. Finance is preparing a defense. The customer is still waiting for an answer. A shared account of the sale can stop three conversations becoming three different outcomes.",
  searchTitle: "Talking to Customers During a Chargeback: Support and Payment Teams",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/repair-replacement-chargeback-evidence", "/company/blog/chargeback-representment"],
  sections: [
    { id: "answer-the-person", title: "Answer the person, not just the case" },
    { id: "agree-before-promising", title: "Agree internally before promising anything else" },
    { id: "keep-both-conversations-moving", title: "Keep the customer conversation and the case moving" },
  ],
  sources: [
    { label: "Stripe: Understanding the complaint and retaining customer communication", href: "https://docs.stripe.com/disputes/responding" },
    { label: "Stripe: Customer withdrawal and the continuing response requirement", href: "https://docs.stripe.com/disputes/withdrawing" },
    { label: "Visa: Documented refunds, customer statements and applicable dispute conditions", href: "https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf" },
    { label: "Trolleys: Customer correspondence, refunds and the case outcome", href: "/services/disputes" },
  ],
};
