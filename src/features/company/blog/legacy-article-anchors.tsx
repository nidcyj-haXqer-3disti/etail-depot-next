import s from "./blog.module.css";

/** Reviewed old reading-guide bookmarks. These are native HTML targets only.
 * The removed worksheet and Clarity subsection fall back to the article title;
 * they do not imply that those former resources or capabilities still exist.
 */
export const LEGACY_ARTICLE_BOOKMARKS: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> = {
  "/company/blog/stripe-alternatives": {
    "compare-pricing": [
      "payment-example"
    ]
  },
  "/company/blog/payment-processing-systems": {
    "check-your-records": [
      "reconcile-a-payout"
    ]
  },
  "/company/blog/what-is-a-chargeback": {
    "title": [
      "response-worksheet",
      "clarity-chargeback-prevention"
    ],
    "chargeback-or-refund": [
      "chargeback-vs-refund",
      "dispute-costs"
    ],
    "answer-the-actual-claim": [
      "what-happens-next",
      "relevant-evidence"
    ],
    "learn-from-the-next-order": [
      "reduce-avoidable-disputes"
    ]
  },
  "/company/blog/payment-api-retries": {
    "remember-the-payment-attempt": [
      "meaning",
      "operation-example"
    ],
    "launch-checks": [
      "failure-tests"
    ],
    "a-changed-request-is-a-new-decision": [
      "bounded-recovery"
    ]
  },
  "/company/blog/how-3d-secure-works": {
    "security-without-an-extra-screen": [
      "exchange",
      "challenge"
    ],
    "authentication-is-not-payment-approval": [
      "outcomes",
      "test"
    ],
    "understand-the-protection": [
      "liability"
    ]
  },
  "/company/blog/account-takeover-fraud": {
    "listen-to-the-customer-report": [
      "how-access-is-lost",
      "review-sequence"
    ],
    "recover-control-of-the-account": [
      "suspected-compromise"
    ],
    "protect-the-next-sensitive-change": [
      "reduce-exposure"
    ]
  },
  "/company/blog/important-invoice-management-tips": {
    "give-the-invoice-somewhere-to-go": [
      "agree-first",
      "send-check"
    ],
    "keep-the-balance-and-conversation-together": [
      "example",
      "follow-up",
      "automation",
      "supplier-bills"
    ]
  },
  "/company/blog/types-of-invoice-discrepancies": {
    "find-the-disagreement": [
      "types",
      "example"
    ],
    "make-the-correction-visible": [
      "resolve",
      "prevent"
    ],
    "check-the-payment-destination": [
      "suspected-fraud"
    ]
  },
  "/company/blog/edi-payment-how-does-it-differ-from-ach-and-eft": {
    "matching": [
      "example"
    ],
    "records": [
      "limits"
    ]
  },
  "/company/blog/pick-the-right-payment-methods-in-a-new-country": {
    "start-with-the-purchase": [
      "start-with-customers",
      "two-purchases"
    ],
    "follow-the-whole-payment": [
      "capability-check"
    ],
    "earn-the-next-rollout": [
      "pilot-and-review"
    ]
  },
  "/company/blog/important-information-about-bic-and-swift-codes": {
    "different-fields-different-jobs": [
      "bic",
      "fields",
      "checklist"
    ],
    "verify-the-change": [
      "example"
    ]
  },
  "/company/blog/profit-and-loss-statement": {
    "statement-lines": [
      "example"
    ]
  },
  "/company/blog/read-a-balance-sheet": {
    "classifications": [
      "example"
    ]
  },
  "/company/blog/credit-card-interest": {
    "grace-period": [
      "read-terms"
    ],
    "daily-cost": [
      "calculation",
      "business-impact",
      "checklist"
    ]
  }
};

export function LegacyArticleAnchors({ path, target }: { path: string; target: string }) {
  return (LEGACY_ARTICLE_BOOKMARKS[path]?.[target] ?? []).map(id =>
    <span className={s.legacyAnchor} id={id} key={id} aria-hidden="true" />,
  );
}
