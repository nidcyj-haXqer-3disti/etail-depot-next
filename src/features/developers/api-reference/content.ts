import { merchantServiceFacts } from "../../../shared/site/product-facts.ts";
import type { DocArticle } from "@/shared/ui/reading-guide/types";

export const apiReferenceArticle: DocArticle = {
  introduction: "Connect a custom website to Cybersource Unified Checkout. Build the session request, hosted form and server result check. Use payment notifications to recover results when the browser is interrupted.",
  prerequisites: [],
  sections: [
    { id: "api-credentials", title: "1. Plan the four parts", outcome: "Your team has the correct sandbox account, an HTTPS checkout and protected server storage for orders, attempts and credentials." },
    { id: "create-session", title: "2. Create a checkout session", paragraphs: [merchantServiceFacts.unifiedCheckout.statement, "Calculate the order total on your server and use the matching account and environment. The sessions endpoint accepts authenticated server requests; it is not a sign-in page or a payment link to share with customers."], outcome: "A verified session belongs to one saved order attempt, with the correct amount, account and checkout origin." },
    { id: "display-checkout", title: "3. Display the hosted checkout", paragraphs: ["Your page provides the space for checkout. Cybersource provides the payment fields. Keep card data out of your own form fields, analytics and logs."], outcome: "The form renders on the intended website, and success, cancellation and connection errors have a defined next action." },
    { id: "payment-status", title: "4. Verify the payment", aliases: ["find-payment", "read-status"], paragraphs: ["Send the checkout result to your server. A browser message, redirect or decoded token is not sufficient evidence to fulfill an order."], outcome: "The server can establish the payment state, match it to the order and apply it without repeating fulfillment." },
    {
      id: "uncertain-result", title: "5. Connect notifications and recovery", aliases: ["reporting-results"],
      paragraphs: ["Set up the notification receiver with your implementation team before launch. A timeout or closed browser can leave the payment outcome unknown. It does not mean the customer was not charged."],
      outcome: "A lost browser result can be recovered without a second charge. The browser and notification paths update the same saved attempt.",
      steps: [
        { title: "Keep the original attempt", text: "Retain the order, gateway account, environment, amount, currency, time and available transaction references. Block overlapping submissions for the same unresolved attempt." },
        { title: "Trace it in Cybersource", text: "Check the original transaction and related operations, or ask support to trace the merchant reference. Use verified notifications where configured. Search and reports can lag; a missing row is not proof of failure." },
        { title: "Resolve before retrying", text: "Apply the confirmed outcome once. If it remains unclear, retain the unresolved attempt instead of submitting a new charge. Follow the provider’s recovery rules for the operation; a reference code alone does not guarantee duplicate prevention." },
      ],
      note: { title: "Support details", text: "Share the environment, merchant and order references, transaction or correlation ID, time zone and error code through the approved support channel. Exclude API secrets, complete tokens, card numbers and security codes." },
      link: { label: "Set up payment notifications", href: "/developers/webhooks" },
    },
    { id: "refunds-and-disputes", title: "6. Manage the payment", aliases: ["choose-action"], paragraphs: ["Use the original operation ID and check its current state before taking another action. Permissions, payment method and processor rules determine which actions are available."], outcome: "Each follow-up action uses the correct operation ID and retains its own confirmed or unresolved result." },
    { id: "payouts", title: "7. Match the account records", aliases: ["financial-impact", "funding-status", "payout-help", "funding-instructions", "support-reference"], paragraphs: [merchantServiceFacts.paymentRecords.statement, "Match the store, reporting period and references. Reports may update at different times."], outcome: "Your operations team can trace an order across gateway and merchant records, with funding checked separately." },
  ],
};

export const apiReferenceContents = [
  { id: "api-credentials", title: "What to build" },
  { id: "create-session", title: "Create a session" },
  { id: "display-checkout", title: "Display checkout" },
  { id: "payment-status", title: "Verify the payment" },
  { id: "uncertain-result", title: "Notifications and recovery" },
  { id: "refunds-and-disputes", title: "Payment actions" },
  { id: "payouts", title: "Account records" },
];

// Static documentation only. Nothing here submits a request or creates a session.
export const sessionRequest = {
  targetOrigins: ["https://shop.example.com"],
  country: "US",
  locale: "en_US",
  allowedCardNetworks: ["VISA", "MASTERCARD"],
  allowedPaymentTypes: ["PANENTRY"],
  captureMandate: { billingType: "FULL", requestEmail: true },
  completeMandate: { type: "CAPTURE" },
  data: {
    clientReferenceInformation: { code: "ORDER-10482" },
    orderInformation: { amountDetails: { totalAmount: "24.00", currency: "USD" } },
  },
};

export const checkoutMarkup = `<div id="payment-buttons"></div>
<div id="payment-form"></div>`;

export const checkoutCode = `// After loading the session's returned clientLibrary
// with its clientLibraryIntegrity and crossorigin="anonymous":
let client;
let checkout;

try {
  client = await VAS.UnifiedCheckout(sessionJWT);
  checkout = await client.createCheckout();
  const resultJWT = await checkout.mount({
    paymentSelection: "#payment-buttons",
    paymentScreen: "#payment-form"
  });

  // Implement this in your application: send the result
  // over HTTPS and show only your server's verified state.
  await submitResultToYourServer(resultJWT);
} catch {
  // Implement a pending/checking message. Preserve the attempt.
  // An error here does not prove that payment failed.
  showPaymentCheckMessage();
} finally {
  checkout?.destroy();
  client?.destroy();
}`;

export const paymentOperations = [
  { title: "Capture an authorization", path: "/pts/v2/payments/{id}/captures", reference: "Authorization ID", text: "Submit an approved authorization for capture. Check the remaining amount and any earlier capture first." },
  { title: "Reverse an authorization", path: "/pts/v2/payments/{id}/reversals", reference: "Authorization ID", text: "Request release of an eligible authorization hold. A reversal is different from refunding a captured payment." },
  { title: "Refund a capture", path: "/pts/v2/captures/{id}/refunds", reference: "Capture ID", text: "Request a linked refund within the remaining refundable amount." },
  { title: "Refund a sale", path: "/pts/v2/payments/{id}/refunds", reference: "Sale payment ID", text: "Use the sale reference when authorization and capture were submitted together." },
  { title: "Void a capture", path: "/pts/v2/captures/{id}/voids", reference: "Capture ID", text: "Cancel an eligible capture before processing advances. Voiding a capture does not necessarily release its authorization hold." },
];

export const cybsReferences = {
  authentication: "https://developer.cybersource.com/docs/cybs/en-us/platform/developer/all/rest/rest-getting-started/restgs-jwt-shared-secret-intro.html",
  certificates: "https://developer.cybersource.com/docs/cybs/en-us/platform/developer/all/rest/rest-getting-started/restgs-jwt-message-intro.html",
  encryption: "https://developer.cybersource.com/docs/cybs/en-us/platform/developer/all/rest/rest-getting-started/restgs-jwt-shared-secret-intro/restgs-mle-shared-secret-intro.html",
  sessions: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/session/session/",
  javascript: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/api-reference/api-reference/",
  security: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/configuration/security-recommendations/security-recommendations/",
  paymentDetails: "https://developer.cybersource.com/docs/cybs/en-us/unified-checkout/developer/all/rest/unified-checkout/uc-token-get-pymnt-details.html",
  versioning: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/upgrading/versioning/versioning/",
  verification: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/transient-tokens/token-verification/",
  start: "https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/get-started/",
  endpoints: "https://developer.cybersource.com/docs/cybs/en-us/endpoints/reference/all/na/endpoints/endpoints.html",
  payments: "https://developer.cybersource.com/api-reference-assets/index.html#payments",
} as const;
