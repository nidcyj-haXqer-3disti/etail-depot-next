import type { BlogArticle } from "./content";

export const signedPaymentRequestArticle: BlogArticle = {
  path: "/company/blog/signed-payment-request-clock-proxy-body",
  title: "The signed payment request must survive the journey",
  description: "Authentication can fail when a request becomes stale or its body and destination change. Diagnose the actual Cybersource authentication method and route before asking a customer to retry.",
  summary: "A valid credential cannot repair a changed message. Follow the sender’s clock, final body and forwarding path while preserving the outcome of each payment attempt.",
  searchTitle: "Payment Request Signatures, Server Clock Drift and Proxy Changes",
  author: { name: "Etail Depot", type: "Organization", url: "/company/about" },
  relatedPaths: ["/company/blog/payment-gateway-testing", "/company/blog/payment-api-retries"],
  sections: [
    { id: "identify-the-message", title: "Identify the message the gateway rejected" },
    { id: "time-at-the-sender", title: "Check the clock that created the request" },
    { id: "preserve-the-request", title: "Follow the signed request through its actual route" },
    { id: "recover-the-purchase", title: "Repair the connection and account for the purchases" },
  ],
  sources: [
    { label: "Cybersource: Current JWT request construction", href: "https://developer.cybersource.com/docs/cybs/en-us/platform/developer/all/rest/rest-getting-started/restgs-jwt-shared-secret-intro/restgs-jwt-con-shared-secret-intro.html" },
    { label: "Cybersource: Inherited HTTP Signature construction and deprecation", href: "https://developer.cybersource.com/docs/cybs/en-us/platform/developer/all/rest/rest-getting-started/restgs-http-message-intro/restgs-http-message-conf-intro.html" },
    { label: "NGINX: Forwarded request paths, headers and bodies", href: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html" },
    { label: "Cybersource: Resolving an uncertain payment", href: "https://developer.cybersource.com/docs/cybs/en-us/payments/developer/gpn/rest/payments/payments-intro/timeouts-intro.html" },
  ],
};
