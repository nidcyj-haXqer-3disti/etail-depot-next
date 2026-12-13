import { merchantServiceFacts, merchantServicePortals } from "../../../shared/site/product-facts.ts";
import type { GuidanceSource } from "@/shared/site/guidance-source";
import type { DocArticle } from "@/shared/ui/reading-guide/types";

// Etail's approved-account handoff, supplied by the operator on 14 November 2026.
// These public entry URLs contain no account identifiers or forwarded input.
export const merchantPortals = merchantServicePortals;

export const accountDetails = [
  { title: "Store name or DBA", text: "The trading name and website domain for the approved store you are connecting." },
  { title: "Merchant ID (MID)", text: "The processing account assigned to this store. Another DBA may have a different MID under the same company." },
  { title: "Organization ID + User ID", text: "The Cybersource sign in details paired with that store in your welcome email. Your User ID may be labeled User Name." },
  { title: "Test or live environment", text: "Confirm which environment each gateway account and set of credentials belongs to. Confirm sandbox access separately from live approval." },
  { title: "API credentials", text: "Follow your chosen app, plugin or custom integration guide before creating keys or certificates. A portal password is not an API key." },
] as const;

export const connectionOptions = [
  { title: "Shopify", owner: "Store owner", text: "Use the approved payment app. The store owner connects the account and activates the provider.", label: "Shopify integration", href: "/resources/shopify-gateway-integration" },
  { title: "WooCommerce", owner: "Merchant or web team", text: "Use the Visa Acceptance Solutions plugin. This walkthrough covers WordPress.com. Confirm the hosting and plugin requirements with your web team before setup.", label: "WooCommerce integration", href: "/resources/woocommerce-gateway-integration" },
  { title: "Custom website", owner: "Developer", text: merchantServiceFacts.unifiedCheckout.statement, label: "Checkout integration", href: "/developers/api-reference" },
] as const;

export const gettingStartedArticle: DocArticle = {
  introduction: "Connect your approved Trolleys merchant account to Shopify, WooCommerce or a custom website. Have the welcome details for that store ready. Account approval alone does not activate website checkout.",
  prerequisites: [],
  sections: [
    {
      id: "checkout",
      title: "1. Choose your website",
      paragraphs: ["Choose the path for your website. Match your accounts and confirm portal access below before configuring checkout."],
      outcome: "You know which guide applies and who will connect your website.",
      aliases: ["checkout-setup", "checkout-specifications", "checkout-flow", "server-setup"],
    },
    {
      id: "integration-access",
      title: "2. Match the store and accounts",
      paragraphs: ["Start with the welcome email from the Etail Depot Merchant Implementation Team. Keep the website, store name, MID and gateway login details together. If the pairing is missing or unclear, ask the implementation team to confirm it."],
      outcome: "The website, DBA, processing MID, gateway account and environment are confirmed for the same store.",
      aliases: ["developer-integration", "integration-access-specifications", "account-mapping", "related-guides", "topics", "merchant-operations", "getting-started", "payment-requests", "payment-records", "refunds-and-disputes", "payouts", "webhooks", "testing-and-launch"],
    },
    {
      id: "portal-access",
      title: "3. Open the right portals",
      paragraphs: [merchantServiceFacts.application.statement, "Use the store’s separate Cybersource login to configure checkout and follow gateway payments."],
      outcome: "Both portals show the expected account. Resolve missing access with the implementation team before continuing.",
      aliases: ["connection-map", "verify-access"],
    },
    {
      id: "payment-methods",
      title: "4. Confirm your payment methods",
      paragraphs: ["Check the methods enabled for your chosen connection. For custom websites, open Payment Configuration → Unified Checkout in the correct store’s Business Center."],
      outcome: "Your chosen integration has its approved payment methods and any required domain verification ready for testing.",
      aliases: ["customer-interface"],
    },
    {
      id: "complete-payment",
      title: "5. Connect, test and confirm launch",
      paragraphs: [merchantServiceFacts.accountHandoff.statement],
      outcome: "Your team has completed the agreed checks and recorded its decision on live launch readiness.",
      aliases: ["implementation-handoff", "credentials", "completion-policy", "checkout-recovery", "checkout-validation"],
    },
  ],
};

export const gettingStartedContents = [
  { id: "checkout", title: "Choose your website" },
  { id: "integration-access", title: "Match your accounts" },
  { id: "portal-access", title: "Portal access" },
  { id: "payment-methods", title: "Payment methods" },
  { id: "complete-payment", title: "Connect, test and launch" },
];

/** Review dependencies, not a second copy of the guide. Consumed only by engineering tools. */
export const accountAccessSource = {
  "id": "account-access",
  "title": "Account access after approval",
  "sourceFiles": [
    "src/shared/site/product-facts.ts",
    "src/shared/site/hosted-services.ts",
    "src/features/developers/getting-started/content.ts",
    "src/features/developers/getting-started/page-content.tsx",
    "src/features/developers/connection-artwork.tsx",
    "src/features/developers/getting-started/account-map-artwork.tsx",
    "src/features/resources/merchant-account-setup/application-guide-steps.tsx"
  ],
  "guides": [
    "/developers/getting-started#integration-access",
    "/developers/getting-started#portal-access",
    "/resources/merchant-account-setup#application-submitted"
  ],
  "reviewWith": [
    { "file": "src/features/use-cases/switch-merchant-services/content.ts", "guides": ["/use-cases/switch-merchant-services#service-section-1"] },
    { "file": "src/features/use-cases/online-businesses/page-content.tsx", "guides": ["/use-cases/online-businesses#plan-your-store"] },
    {
      "file": "src/features/resources/help/page-content.tsx",
      "guides": [
        "/resources/help#access",
        "/resources/help#checkout"
      ]
    },
    {
      "file": "src/features/company/blog/merchant-id-page.tsx",
      "guides": [
        "/company/blog/merchant-id"
      ]
    },
    {
      "file": "src/features/resources/integrations/shopify/shopify-content.ts",
      "guides": [
        "/resources/shopify-gateway-integration#check-your-email"
      ]
    },
    {
      "file": "src/features/resources/integrations/shopify/shopify-credentials-email-art.tsx",
      "guides": [
        "/resources/shopify-gateway-integration#check-your-email",
        "/resources/woocommerce-gateway-integration#check-your-email"
      ]
    },
    {
      "file": "src/features/resources/integrations/woocommerce/woocommerce-content.ts",
      "guides": [
        "/resources/woocommerce-gateway-integration#check-your-email"
      ]
    }
  ]
} as const satisfies GuidanceSource;
