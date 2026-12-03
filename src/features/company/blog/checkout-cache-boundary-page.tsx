import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutCacheBoundaryArticle } from "./checkout-cache-boundary-content";

export function CheckoutCacheBoundaryPage() {
  return <BlogArticlePage article={checkoutCacheBoundaryArticle}>
    <p>Your team fixes a checkout error, releases the change and completes a successful test. Later, a returning customer reports the original problem. A new browser window works; the phone they used yesterday still does not.</p>
    <p>There may be more than one copy of the checkout in circulation. On a store using a service worker, code installed in the browser can control how pages fetch and reuse files. The merchant needs to know which copy reached the customer, not just which version is currently on the server.</p>

    <section id="which-copy-is-running" aria-labelledby="which-copy-is-running-title">
      <h2 id="which-copy-is-running-title">Find which copy the customer receives</h2>
      <p>A service worker is not present on every store. Where the website or its software installs one, include it in the release investigation. Ask the web team whether the affected page is controlled by an earlier worker and whether the payment script came from its stored files, an ordinary browser cache or the hosting service.</p>
      <p>MDN describes a default update sequence in which a new worker can be installed but wait while the previous version still controls open pages. Publishing a replacement therefore does not establish that every existing visit is using it. Different visitors can legitimately be at different points in the transition.</p>
      <p>The developer can design other activation behavior, but immediate replacement is not automatically safer. A newly active worker may serve files to a page already running older code. The team must demonstrate that the resulting combination still understands the purchase, or offers a supported recovery before further payment activity.</p>
      <p>Our <Link href="/company/blog/checkout-release-open-browser-compatibility" prefetch={false}>open checkout release article</Link> follows that compatibility question. A service worker adds a particular delivery mechanism to investigate. It does not change the business requirement that an interrupted purchase retains an understandable history.</p>
    </section>

    <section id="do-not-share-the-purchase" aria-labelledby="do-not-share-the-purchase-title">
      <h2 id="do-not-share-the-purchase-title">A reusable page must not reuse someone else’s purchase</h2>
      <p>Reusable images, styles and versioned application files can make checkout faster. A generated response containing a customer’s order, personal details or temporary payment session is a different kind of material. It must not become a common saved response handed to another visitor.</p>
      <p>Consider a hypothetical optimization that stores the response from a session endpoint using only its URL. Two customers ask that address to prepare different purchases. If the cache serves the first saved response to the second customer, the server’s correct session creation logic may never run for that second request.</p>
      <p>The mistake could appear as an expired payment view, a wrong purchase context or exposed customer information. The consequence depends on what the application put in the response and which checks still run. Do not assume a provider signature makes a response suitable for every order merely because it has not been altered.</p>
      <p>Ask the developer to separate the public page structure from the protected, current purchase data. Cybersource’s troubleshooting guidance calls for a fresh session as the customer starts checkout, rather than a capture context cached across page loads. Caching a result cannot extend its validity or authorize its use for a different customer.</p>
      <p>The remedy is not to disable every useful cache on the website. It is to identify the responses that must remain specific to the authorized purchase and prove that each delivery layer handles them accordingly.</p>
    </section>

    <section id="own-the-cache-rule" aria-labelledby="own-the-cache-rule-title">
      <h2 id="own-the-cache-rule-title">One cache header does not govern every stored copy</h2>
      <p>HTTP caching instructions distinguish a response that may be stored privately from one that should not be stored. MDN also distinguishes <code>no-cache</code>, which permits storage but requires validation before ordinary reuse, from <code>no-store</code>. The names are easy to misread during an optimization change.</p>
      <p>Those HTTP instructions do not settle every application storage decision. The browser’s explicit Cache API does not automatically honor HTTP caching headers. A service worker or other script using that API needs its own deliberate inclusion and exclusion rules. A developer must inspect those rules rather than assuming one server header protects every copied response.</p>
      <p>Have the responsible team trace the actual path through the browser, service worker, host and any delivery network. Identify who owns each relevant rule, how an incorrect stored response is removed and how the next release avoids creating it again. Clearing one layer without locating the source is a temporary observation, not a durable correction.</p>
      <p>Do not use an offline copy of a success screen as evidence of payment. If the network becomes unavailable after submission, retain the original attempt references and establish the provider result when possible. A visible confirmation saved earlier cannot answer what happened to the present purchase.</p>
    </section>

    <section id="returning-customer-test" aria-labelledby="returning-customer-test-title">
      <h2 id="returning-customer-test-title">Test the visitor who has been here before</h2>
      <p>In the approved test environment, prepare a browser on the earlier release, leave its normal stored state in place and introduce the proposed change. Compare that returning visit with a fresh one. Test any supported offline or reconnection behavior without letting a simulated success trigger a real payment or fulfillment action.</p>
      <p>Also use two separate customer sessions with visibly different test purchases. Confirm that each receives its own order details and permitted payment context. A single successful session cannot establish isolation between customers.</p>
      <p>For a Trolleys custom connection, keep these observations with the <Link href="/developers/testing" prefetch={false}>checkout acceptance evidence</Link>. The website team owns its delivery and storage behavior; the account’s approved gateway flow still governs session handling and payment verification.</p>
      <p>A good performance change serves reusable material quickly while keeping each purchase current and private. The merchant should be able to explain both, including to the customer whose phone remembers yesterday.</p>
    </section>
  </BlogArticlePage>;
}
