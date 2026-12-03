import type { BlogArticle } from "./content";

export const paymentWaitingCapacityArticle: BlogArticle = {
  path: "/company/blog/payment-connection-pools-timeouts-capacity",
  title: "Your store can run out of room to wait for a payment service",
  description: "Slow payment operations can occupy local connections and workers before a provider limit is reached. Review pool waits, timeout scope and the purchase that remains unresolved.",
  summary: "A capacity decision needs to identify where work waits and what each deadline covers. Keep a slow dependency from taking over the store while preserving original payment outcomes.",
  searchTitle: "Payment Connection Pools, Application Timeouts and Checkout Capacity",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/api-rate-limiting", "/company/blog/payment-api-retries"],
  sections: [
    { id: "where-the-wait-begins", title: "Find out where the request is waiting" },
    { id: "what-the-deadline-covers", title: "Agree what the application’s deadline covers" },
    { id: "protect-the-rest-of-the-store", title: "Keep a slow dependency from occupying the whole store" },
    { id: "accept-the-busy-day", title: "Accept the store under a slow response" },
  ],
  sources: [
    { label: "HTTPX: Pool, connection, write and read timeouts", href: "https://www.python-httpx.org/advanced/timeouts/" },
    { label: "AWS: Isolating slow dependencies and occupied resources", href: "https://builder.aws.com/content/3EuxuD6bWtQ6gEp9FaKQfd3Z2AM/using-dependency-isolation-to-contain-concurrency-overload" },
    { label: "AWS: Timeout scope and repeated work", href: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter" },
    { label: "Cybersource: Original payment outcomes after a timeout", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
