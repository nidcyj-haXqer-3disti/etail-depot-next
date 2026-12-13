/** Operator-selected public offer. This is not a processor configuration or card agreement. */
export const productFacts = {
  version: "2026-11-14.1",
  currency: "USD",
  payments: {
    offerName: "Trolleys merchant services",
    cardRateLabel: "2.9% + 30¢",
    cardRateBasisPoints: 290,
    cardFixedFeeCents: 30,
    paymentLinkOrQrFeeCents: 20,
    saleRecordsRateLabel: "0.4%",
    saleRecordsRateBasisPoints: 40,
    monthlyFeeDollars: 0,
    setupFeeDollars: 0,
    internationalRateLabel: "1.5%",
    conversionRateLabel: "1%",
    manualEntryRateLabel: "0.5%",
    disputeFeeDollars: 35,
    disputeResponseFeeDollars: 15,
    scope: "US businesses · USD · domestic online card payments",
  },
  cards: {
    minimumDepositDollars: 200,
    annualFeeDollars: 0,
    monthlyFeeDollars: 0,
    repayment: "Pay in full each month",
  },
} as const;

/** Approved post-approval entrances; neither is the hosted application Welcome page. */
export const merchantServicePortals = {
  backoffice: "https://backoffice.infinicept.com/etaildepot/login",
  gateway: "https://ebc2.cybersource.com/ebc2/",
} as const;

/** Public service facts, separate from prices and from measured customer outcomes.
 * Guide pages own the detailed instructions. These statements are shared by human and agent journeys.
 */
export const merchantServiceFacts = {
  application: {
    statement: "Use Merchant Dashboard to complete your application, respond to requests and follow its review. After approval, use the Back Office Operations Portal for your merchant activity.",
    guide: "/resources/merchant-account-setup#application-submitted",
  },
  accountHandoff: {
    statement: "After approval, our implementation team confirms the store’s merchant and gateway details, access and payment features. Your web team or store administrator connects checkout. Agree the tests and launch checks before moving new payments.",
    guide: "/developers/getting-started#complete-payment",
  },
  accountOperations: {
    statement: "Follow transactions, funding and disputes for your assigned merchant accounts. Select the intended MID before reviewing its records.",
    guide: "/developers/getting-started#portal-access",
  },
  gatewayAdministration: {
    statement: "Manage API keys, payment settings and gateway payment records in the Cybersource Business Center for the selected store.",
    guide: "/developers/getting-started#portal-access",
  },
  additionalDba: {
    statement: "Existing Trolleys merchants can use + Location to request another MID under the same LLC or corporation. Keep the legal company name, enter the new DBA and website, then submit for review. Approval and checkout setup are separate steps.",
    guide: "/resources/merchant-account-setup#additional-mid",
  },
  storeAccountMapping: {
    statement: "For two separately approved DBAs under one company, connect each store with its assigned gateway credentials. An authorized user can select the corresponding MID in Back Office to follow that store’s payments and funding. Keep each website, DBA, MID and gateway account paired in your records.",
    guide: "/developers/getting-started#integration-access",
  },
  unifiedCheckout: {
    statement: "Your server creates an authenticated Cybersource checkout session. Your website displays the hosted payment fields, and your server verifies the result before the order is fulfilled.",
    guide: "/developers/api-reference#create-session",
  },
  paymentRecords: {
    statement: "Match the gateway payment reference with the merchant activity for the intended MID. Follow the associated funding record in Back Office. A gateway payment result and a bank deposit are different stages.",
    guide: "/services/reconciliation",
  },
} as const;

export type MerchantServiceFactId = keyof typeof merchantServiceFacts;
type ServiceEvidence = {
  basis: readonly ("operator-confirmed" | "supplied-documentation" | "observed-workflow" | "provider-documentation")[];
  support: string;
  boundary: string;
  references?: readonly string[];
};

/** Review evidence only, never customer testimonials or a claim that every account was tested.
 * Original captures and the detailed evidence index remain in the ignored private workspace.
 */
export const merchantServiceEvidence = {
  application: {
    basis: ["observed-workflow"],
    support: "The recorded test application reached submission and its status was visible in Merchant Dashboard.",
    boundary: "Submission did not establish approval or activated processing.",
  },
  accountHandoff: {
    basis: ["supplied-documentation", "operator-confirmed"],
    support: "The merchant welcome email pairs the store and processing MID with gateway Organization ID and User ID. Supplied integration guidance and the agreed launch handoff define the merchant, web team and implementation responsibilities.",
    boundary: "A documented handoff is not a promise of approval, managed migration or a fixed launch date.",
  },
  accountOperations: {
    basis: ["supplied-documentation", "observed-workflow"],
    support: "The Back Office user guide and recorded merchant portal view show the assigned-account selector and transaction, funding and dispute areas.",
    boundary: "The recorded view used administrator access. Each merchant user’s permissions and assigned MIDs must be confirmed.",
  },
  gatewayAdministration: {
    basis: ["supplied-documentation", "observed-workflow"],
    support: "The welcome instructions and recorded Business Center screens establish separate gateway access, key management, payment configuration and transaction records. The house-account review also opened invoice forms, recurring plan and subscription setup, customer notification previews, Virtual Terminal and report settings.",
    boundary: "Feature access and permissions must be confirmed for each merchant account. The billing review used discarded forms and read-only settings; invoice delivery, token creation, recurring charges and settlement were not verified. Visible settings do not establish successful processing.",
  },
  additionalDba: {
    basis: ["operator-confirmed", "observed-workflow"],
    support: "The operator confirmed the same-company, new-DBA arrangement. The recorded + Location walkthrough reached review and submission, and the public guide reconstructs those recorded steps.",
    boundary: "An additional application is not an issued MID. The observed account selector was separate from this test application and does not prove its approval.",
  },
  storeAccountMapping: {
    basis: ["supplied-documentation", "operator-confirmed", "observed-workflow"],
    support: "The welcome-email mapping and confirmed DBA arrangement support this conditional operating example. Selecting an existing account in the recorded merchant portal changed the active MID and report scope.",
    boundary: "The two-DBA description is an operating example, not a named customer case or evidence that the observed accounts shared a legal company. Access is limited to assigned accounts.",
  },
  unifiedCheckout: {
    basis: ["provider-documentation", "observed-workflow"],
    support: "Cybersource documents authenticated POST /uc/v1/sessions. The private connection preview mounted payment options and card-entry fields and returned to choices on cancellation.",
    boundary: "The endpoint is a server API, not a browser sign-in or standalone payment link. The preview had payment completion disabled; no successful payment, refund or wallet transaction was tested.",
    references: ["https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/integration-guide/session/session/"],
  },
  paymentRecords: {
    basis: ["observed-workflow", "supplied-documentation"],
    support: "The paired dashboard review matched gateway request references to merchant payment records and associated funding entries. This later paired review supersedes earlier unmatched-report observations.",
    boundary: "No bank receipt or available bank balance was verified. Reporting timing and permissions remain account-specific.",
  },
} as const satisfies Readonly<Record<MerchantServiceFactId, ServiceEvidence>>;

/** Provenance stays available for content review; no provider capability is inferred from a benchmark. */
export const productFactEvidence = {
  approvedBy: "Etail Depot operator, D132 card and additional-payment pricing, D137 optional-service pricing, D138 live integration approval, D147 customer-facing fee language, D154 commercial presentation, D158 Two Step packaging, D159 base pricing, D191 merchant-entry fee scope, D193 dispute pricing and the 14 November 2026 payment-link/QR fee confirmation",
  reviewedOn: "2026-11-14",
  merchantServices: merchantServiceEvidence,
  payments: {
    source: ["https://stripe.com/pricing"],
    approval: "D159 sets the operator-selected Trolleys Two Step rate to 2.9% + 30 cents per successful domestic online card payment, preserving D158's no monthly fee. Its earlier included creation/sharing treatment is superseded by the operator's 14 November 2026 payment-link and QR fee confirmation below. No separate 0.1% charge or membership is added. D193 replaces D132's dispute-received fee with $35 per dispute; the other selected fees remain. D137 sets a separate optional 0.4% Trolleys service fee on eligible enrolled successful-payment volume. D138 records the operator's confirmation that the Order Insight integration is live and approved. D154 names that service Trolleys Clarity without changing its price or coverage. D419 retires that public product name in favor of the descriptive service name Dispute prevention; fee and eligibility terms are unchanged. D147 removes vendor-charge line items and sourcing language from the public offer. Only displayed base and service fees are calculated; applicable account charges remain governed by the disclosed service agreement. Public offer approval does not configure provider billing or waive unverified upstream costs.",
    paymentLinkAndQrApproval: "On 14 November 2026, the operator confirmed an additional 20 cents per successful payment through either a payment link or QR code. A QR payment incurs one 20-cent fee, not two fees. The charge is not for creating or sharing a link. Base processing rates and other fees remain unchanged. This public offer confirmation does not configure provider billing or determine refund treatment.",
    disputeFeeApproval: "D193 sets the fee for each dispute received to $35. The separate manual dispute response fee and its existing return-on-win condition are unchanged.",
    manualEntryScopeApproval: "D191 confirms the additional 0.5% applies to merchant-entered card details, not customer-entered online checkout.",
    achAvailabilityApproval: "D233: the operator confirms ACH is available through Trolleys. ACH fees, timing, account-specific checkout options and Clarity eligibility are not supplied or inferred. The published fee calculator covers card payments only.",
    // Pricing/billing verification only; service workflow evidence is recorded separately above.
    processingConfigurationIndependentlyVerified: false,
    orderInsight: {
      status: "Live and approved",
      evidence: "Operator confirmation: Integration is live and approved.",
      independentlyTested: false,
    },
    unresolved: ["Program eligibility and restricted industries", "Payout timing and reserves", "Merchant-specific enrollment and transaction coverage", "Vendor quote, billing basis and applicable charges", "Clarity fee lifecycle and refund terms", "Optional services and network charges"],
  },
  cards: {
    source: "Operator explicitly selected $200 minimum deposit, $0 annual/monthly fee and full monthly repayment.",
    issuerAgreementVerified: false,
    unresolved: ["Eligibility", "Credit limit and deposit relationship", "Deposit custody and return", "Other charges", "Issuer agreement"],
  },
} as const;

export const saleRecordsOffer = {
  name: "dispute prevention",
  brandName: "Dispute prevention",
  availability: "Available",
  rateLabel: productFacts.payments.saleRecordsRateLabel,
  rateBasisPoints: productFacts.payments.saleRecordsRateBasisPoints,
  feeBasis: "of the amount of eligible, successful payments enrolled in the service",
  description: "Help customers recognize purchases and prevent eligible fraud disputes.",
  integration: "Live Order Insight integration for supported purchase details and eligible fraud-dispute deflection.",
} as const;
