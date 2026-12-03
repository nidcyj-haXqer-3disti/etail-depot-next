import type { BlogArticle } from "./content";

export const agentInstructionLimitsArticle: BlogArticle = {
  "path": "/company/blog/ai-shopping-instructions-limits-expiry",
  "title": "A shopping agent’s permission can change before checkout",
  "description": "A shopping agent must stay within the whole purchase instruction. Consider spending conditions, deadlines and withdrawal alongside the actual order and payment status.",
  "summary": "The filter is under budget until shipping is added. The same instruction may also expire or be withdrawn before checkout finishes. Keep the customer’s conditions connected to the order.",
  "searchTitle": "AI Shopping Spending Limits, Expired Instructions and Withdrawal",
  "author": {
    "name": "Etail Depot",
    "type": "Organization",
    "url": "/company/about"
  },
  "relatedPaths": [
    "/company/blog/ai-shopping-agent-purchase-authority",
    "/company/blog/card-authorization"
  ],
  "sections": [
    {
      "id": "the-whole-instruction",
      "title": "A spending limit is only part of the instruction"
    },
    {
      "id": "permission-has-a-deadline",
      "title": "Permission needs a usable deadline"
    },
    {
      "id": "withdrawal-and-the-order",
      "title": "Stopping the agent and canceling an order are different events"
    },
    {
      "id": "a-current-answer",
      "title": "Give the customer a current answer"
    }
  ],
  "sources": [
    {
      "label": "AP2: Mandate constraints and verification rules",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/agent_authorization.md"
    },
    {
      "label": "AP2: Expiry recommendation for autonomous mandates",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md"
    },
    {
      "label": "Visa: Instruction cancellation and already issued credentials",
      "href": "https://developer.visa.com/docs/visa-intelligent-commerce/workflows"
    }
  ]
};
