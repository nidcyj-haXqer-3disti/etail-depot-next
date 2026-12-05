import type { BlogArticle } from "./content";

/** Archive G0108, adapted with current event, payment recovery and refund guidance. */
export const eventPaymentsArticle: BlogArticle = {
  path: "/company/blog/event-payment-processing",
  title: "Event payment processing: plan from ticket sale to closeout",
  description: "A buyer has paid for two tickets but cannot find the confirmation email. At the entrance, that payment problem becomes an admission problem. Event payment processing needs to connect the original order, its confirmed payment and the right to enter, then keep refunds and proceeds traceable after the venue closes.",
  summary: "Plan event payments from ticket sale to closeout. Handle missing tickets, interrupted payments, venue outages, refunds and matching records.",
  searchTitle: "Event payment processing: tickets, refunds and closeout",
  relatedPaths: ["/company/blog/ecommerce-payment-processing", "/company/blog/payment-capture"],
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  sections: [
    { id: "ticket", title: "Define what a successful ticket sale creates" },
    { id: "uncertainty", title: "Rehearse an interrupted payment" },
    { id: "venue", title: "Plan the venue separately from online sales" },
    { id: "closeout", title: "Close the event using matched records" },
  ],
  sources: [
    { label: "Stripe: Planning payments before, during and after an event", href: "https://stripe.com/resources/more/event-payment-processing-how-to-make-payments-easier-to-manage-and-more-convenient-for-attendees" },
    { label: "Eventbrite: Find your tickets", href: "https://support.eventbrite.com/hc/en-us/articles/34821216103442-Find-your-tickets" },
    { label: "Stripe: Payment status and recovery after an interrupted checkout", href: "https://docs.stripe.com/payments/payment-intents" },
    { label: "Stripe Terminal: Offline collection and decline risk", href: "https://docs.stripe.com/terminal/features/operate-offline/collect-card-payments" },
    { label: "Eventbrite: Canceling an event, attendee notices and refunds", href: "https://support.eventbrite.com/hc/en-us/articles/34864842873874-Cancel-your-event" },
    { label: "Eventbrite: Full and partial refunds and ticket validity", href: "https://support.eventbrite.com/hc/en-us/articles/34864864158994-Issue-a-full-or-partial-refund" },
  ],
};
