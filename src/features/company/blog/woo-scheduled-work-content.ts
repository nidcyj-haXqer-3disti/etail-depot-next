import type { BlogArticle } from "./content";

export const wooScheduledWorkArticle: BlogArticle = {
  path: "/company/blog/woocommerce-scheduled-actions-after-update",
  title: "The WooCommerce update is finished. Some order work may still be waiting.",
  description: "Scheduled actions can leave customer work unfinished after a successful checkout. Read the affected job, its owner and the actual order outcome before attempting recovery.",
  summary: "A failed background action is not a payment verdict. Establish what the work was meant to do, what already happened and how its extension supports a safe recovery.",
  searchTitle: "Checking WooCommerce Scheduled Actions After a Gateway Update",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/woocommerce-payment-error-logs", "/company/blog/woocommerce-staging-live-payment-settings"],
  sections: [
    { id: "name-the-obligation", title: "Find the customer obligation behind the job" },
    { id: "read-the-delay", title: "Separate waiting work from broken work" },
    { id: "decide-the-recovery", title: "A failed job does not authorize a second payment" },
    { id: "finish-the-work", title: "Close the customer’s case as well as the queue" },
  ],
  sources: [
    { label: "WooCommerce: Scheduled actions and WP Cron", href: "https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/scheduled-actions/" },
    { label: "Action Scheduler: Administration, action logs and search", href: "https://actionscheduler.org/admin/" },
    { label: "Action Scheduler: Background processing and timeout status", href: "https://actionscheduler.org/" },
  ],
};
