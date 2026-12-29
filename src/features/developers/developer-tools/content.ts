import type { DocArticle } from "@/shared/ui/reading-guide/types";

export const developerToolReferences = {
  checkout: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/get-started/",
  invoicing: "https://developer.cybersource.com/docs/cybs/en-us/invoicing/developer/all/rest/invoicing/invoicing-ebc.html",
  recurringPlans: "https://developer.cybersource.com/docs/cybs/en-us/recurring-billing/user/all/rest/recurring-billing-user/manage-plans/create-plan.html",
  recurringSubscriptions: "https://developer.cybersource.com/docs/cybs/en-us/recurring-billing/user/all/rest/recurring-billing-user/manage-subscriptions/create-subscriptions-cust-token.html",
  recurringRequirements: "https://developer.cybersource.com/docs/cybs/en-us/recurring-billing/user/all/na/RBSubscriptions/recur-bill-services-intro/recur-bill-services-prereqs.html",
  reactivation: "https://developer.cybersource.com/docs/cybs/en-us/recurring-billing/user/all/rest/recurring-billing-user/manage-subscriptions/reactivate-subscription.html",
  sdks: "https://developer.cybersource.com/hello-world/rest-api-sdks.html",
  api: "https://developer.cybersource.com/api-reference-assets/index.html",
  sandbox: "https://developer.cybersource.com/hello-world.html",
  responses: "https://developer.cybersource.com/api/reference/response-codes.html",
  errors: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/testing/error-handling/error-handling/",
  reasons: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/testing/reason-codes/reason-codes/",
  troubleshooting: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/troubleshooting/",
  transactionId: "https://developer.cybersource.com/docs/cybs/en-us/api-fields/reference/all/so/api-fields/client-ref-info-transaction-id.html",
  timeouts: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/ctv/rest/payments/payments-intro/timeouts-intro.html",
  transactions: "https://developer.cybersource.com/docs/cybs/en-us/txn-search/developer/all/rest/txn-search.html",
  mcpSdk: "https://developer.cybersource.com/resources/developer-mcp-sdk.html",
  mcpPackage: "https://pypi.org/project/cybersource-developer-mcp/",
} as const;

/** Published uvx setup for the Cybersource Developer MCP server.
 * Recheck the command, package version and both listings before changing the verified date. */
export const assistantToolSetup = {
  verified: "29 December 2026",
  packageVersion: "0.0.4",
  config: `{
  "mcpServers": {
    "cybersource-developer-mcp": {
      "command": "uvx",
      "args": ["cybersource-developer-mcp", "start"]
    }
  }
}`,
} as const;

export const developerToolsArticle: DocArticle = {
  introduction: "Find a checkout problem, check the fix or choose the tools for your integration.",
  prerequisites: [],
  sections: [
    { id: "troubleshooting", title: "Troubleshooting", paragraphs: ["Choose the problem you see. Keep the original order attempt and any provider reference while you investigate."] },
    { id: "integration-tools", title: "Documentation and SDKs" },
    { id: "ai-assistant", title: "Use with an AI assistant", paragraphs: ["Cybersource publishes a Developer MCP server. It gives an AI coding assistant current SDK documentation and code help while your developer builds the checkout integration."] },
    { id: "sandbox-tools", title: "Sandbox tools" },
    { id: "account-records", title: "Payment and account records" },
    { id: "payment-requests", title: "Optional portal payment tools", aliases: ["choose-request", "create-share", "request-result", "request-follow-up"],
      paragraphs: ["Portal tools are separate from a custom website integration. Ask the account team which options are enabled and who is permitted to use them."],
    },
    { id: "support-handoff", title: "Integration support",
      paragraphs: ["Start with the Trolleys implementation contact in your welcome email. They can help with access, enablement and escalation to the gateway team. Send a concise description through the approved support channel."],
      rows: [
        { title: "Impact", text: "Which customer action is affected, when it started, whether it happens every time and whether new attempts are paused. State if a payment is unresolved before requesting another attempt." },
        { title: "Where it happened", text: "Test or production, website origin, affected store and gateway account, timestamp with time zone, and browser or SDK version where relevant." },
        { title: "What happened", text: "The expected result, actual status and steps to reproduce it. Identify whether the error came from an API response, SDK exception or SDK event, with its reason or code and available correlation ID. Include the original order and operation references; for a notification, include subscription and delivery trace references." },
        { title: "What you checked", text: "Whether the original operation appears in Cybersource, whether its result was verified, and what recovery has already run. Describe any reporting delay or unresolved attempt." },
      ],
      note: { title: "Share references, not secrets", text: "Use the approved support channel. Remove card numbers, security codes, passwords, API secrets, private certificates, complete tokens, cookies and authorization headers. Share only necessary redacted diagnostics, not a full network or HAR export. Do not post customer records in a public issue or chat." },
      outcome: "For a planned change, the account setup, responsibilities and test scope are clear. For an issue, support can identify the original attempt and what has already been checked without receiving secrets.",
      link: { label: "Contact integration support", href: "/company/contact#integration" },
    },
  ],
};

export const developerToolsContents = [
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "integration-tools", title: "Documentation and SDKs" },
  { id: "ai-assistant", title: "AI assistant" },
  { id: "sandbox-tools", title: "Sandbox tools" },
  { id: "account-records", title: "Account records" },
  { id: "payment-requests", title: "Portal payment tools" },
  { id: "support-handoff", title: "Integration support" },
];
