import type { BlogArticle } from "./content";

export const paymentReplyAiArticle: BlogArticle = {
  path: "/company/blog/workplace-ai-payment-customer-records",
  title: "The AI can help with the reply without reading the whole payment record",
  description: "Use a clear boundary between drafting customer replies and handling payment records. Review the information an AI tool receives and verify the final message against the actual transaction.",
  summary: "A colleague wants help explaining a refund. Uploading the customer’s file gives the writing tool more responsibility than the task requires.",
  searchTitle: "Workplace AI Tools, Card Details and Customer Payment Replies",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/storing-card-information", "/company/blog/card-data-flow-changing-pci-scope"],
  sections: [
    { id: "draft-the-explanation", title: "Give the writing task its own brief" },
    { id: "review-the-connection", title: "An automatic summary still sends information somewhere" },
    { id: "verify-the-reply", title: "The payment record must remain the source of the answer" },
  ],
  sources: [
    { label: "FTC: AI services and privacy and confidentiality commitments", href: "https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/01/ai-companies-uphold-your-privacy-confidentiality-commitments" },
    { label: "FTC: Using fictitious information and limiting unnecessary access", href: "https://www.ftc.gov/business-guidance/resources/start-security-guide-business" },
    { label: "PCI SSC: Card data in unintended communication channels", href: "https://www.pcisecuritystandards.org/faqs/1157/" },
    { label: "PCI SSC: Security codes must not be retained after authorization", href: "https://www.pcisecuritystandards.org/faqs/1280/" },
  ],
};
