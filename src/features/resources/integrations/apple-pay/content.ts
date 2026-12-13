import type { DocArticle } from "@/shared/ui/reading-guide/types";

export const applePayArticle: DocArticle = {
  introduction: "Add Apple Pay to your existing Cybersource Unified Checkout. Confirm account access, connect your website domain and test the payment with your web team.",
  prerequisites: [
    "A working Unified Checkout on an HTTPS website, with card payments already connected.",
    "The store’s Business Center login and confirmed Apple Pay availability for its gateway account.",
    "A web team that can publish a domain file and update your checkout configuration.",
  ],
  sections: [
    { id: "confirm-account", title: "1. Confirm your account", outcome: "Your store, gateway account, environment and supported Apple Pay card networks are confirmed." },
    { id: "enroll-apple-pay", title: "2. Download the domain file", outcome: "You have the file supplied by Apple Pay setup in Unified Checkout." },
    { id: "verify-domain", title: "3. Verify your website", outcome: "For production, the file opens directly over HTTPS and Business Center confirms every checkout hostname. For sandbox, the required test setup is confirmed." },
    { id: "enable-checkout", title: "4. Add Apple Pay to checkout", outcome: "Apple Pay is included in the checkout configuration, with your existing payment options preserved." },
    { id: "test-apple-pay", title: "5. Test the payment", outcome: "Payment, cancellation, card fallback and transaction checks pass in the agreed test environment." },
    { id: "go-live", title: "6. Check the live setup", outcome: "Production enrollment, domains and the authorized live payment check are complete." },
    { id: "troubleshooting", title: "If something does not work" },
  ],
};

const cybs = "https://developer.cybersource.com/docs/cybs/en-us/unified-checkout/developer/all/rest/unified-checkout/";
export const applePaySources = {
  enrollment: cybs + "uc-pay-methods-intro/uc-pay-methods-dig-wallets/uc-pay-methods-dig-wallets-applepay/uc-enable-digital-pay-applepay.html",
  testDevice: cybs + "uc-pay-methods-intro/uc-pay-methods-dig-wallets/uc-pay-methods-dig-wallets-applepay/uc-enable-digital-pay-applepay-prep-test-device.html",
  paymentTypes: cybs + "uc-setup-capture-context/uc-capture-context-features/uc-cc-allowed-pay-type.html",
  origins: cybs + "uc-setup-capture-context/uc-capture-context-features/uc-cc-target-origin.html",
  configuration: cybs + "uc-intro-setup/uc-intro-setup-ebc/uc-ebc-api-info.html",
  sandbox: "https://developer.apple.com/apple-pay/sandbox-testing/",
  domain: "https://developer.apple.com/documentation/applepaywebmerchantregistrationapi/preparing-merchant-domains-for-verification",
  browsers: "https://developer.apple.com/apple-pay/whats-new/",
} as const;

/** A partial request for a checkout currently offering card entry only. Never a payment runtime. */
export const applePaySessionFields = {
  targetOrigins: ["https://checkout.example.com"],
  allowedPaymentTypes: ["PANENTRY", "APPLEPAY"],
} as const;
