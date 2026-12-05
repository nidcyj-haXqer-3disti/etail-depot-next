import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentSdkUpgradeArticle } from "./payment-sdk-upgrade-content";

export function PaymentSdkUpgradePage() {
  return <BlogArticlePage article={paymentSdkUpgradeArticle}>
    <p>A dependency update can occupy one line in a developer’s change list. The merchant sees the same checkout, the same payment methods and no new feature to approve. It is tempting to regard the update as routine housekeeping.</p>
    <p>Maintenance should be routine. Confidence still has to come from what changed and how the store uses it. A small version change can sit directly between a payment decision and the order the warehouse sees.</p>

    <section id="name-the-change" aria-labelledby="name-the-change-title">
      <h2 id="name-the-change-title">Name the change behind the version number</h2>
      <p>An SDK is a provider’s software library that helps the application communicate with its services. The surrounding application still decides what to request, how to interpret a result and what to do with the order. Updating the library does not transfer those responsibilities to the provider.</p>
      <p>Ask for the installed version, proposed version and relevant release notes, including the releases between them. Cybersource’s official Node.js release history records changes to API families as well as authentication, dependencies and response handling. Those are different reasons to test a change, even when the merchant’s visible checkout remains identical.</p>
      <p>The review should explain which documented changes touch this integration. A newly available API does not establish that the merchant account can use it. A library’s supported runtime also needs to match the host. Do not confuse an update to the server SDK with a change to a hosted browser component that follows its own provider instructions.</p>
      <p>Give the maintenance task a defined purpose: a required compatibility change, a security correction or support for an approved integration requirement. That helps the merchant understand the timing without turning every release note into a new product promise.</p>
    </section>

    <section id="read-the-response" aria-labelledby="read-the-response-title">
      <h2 id="read-the-response-title">Read a new field without inventing a new payment decision</h2>
      <p>A response can gain information without changing the fields the store needs. In its Unified Checkout documentation, Cybersource tells implementers to handle additional response fields and changes in their order. Rejecting every response that differs from one captured example can therefore break a connection that remains valid under the documented contract.</p>
      <p>The application should read fields by their defined names and validate the values it relies on. Where the contract permits additional optional fields, an unfamiliar extra field need not invalidate the whole response. But a missing required identifier, unexpected amount or currency, failed signature check or unrecognized consequential status is a different finding.</p>
      <p>Never convert “I could not interpret the result” into “payment approved.” Nor does an unfamiliar result prove a decline. Preserve the original operation and use the supported investigation path before taking another financial action or releasing goods.</p>
      <p>Check the actual language and library behavior. Cybersource’s .NET SDK, for example, documents model extensions for fields not yet represented by typed properties. That feature belongs to that client; it does not establish how every SDK handles unknown data. The developer should show what reaches your own validation and order logic.</p>
      <p>A useful test adds an allowed optional field and changes field ordering without changing the established result. Separate tests remove a required value or supply a consequential status the application cannot safely handle. The first should preserve compatibility; the others should reach a deliberate unresolved or error path rather than silently relaxing validation.</p>
    </section>

    <section id="test-your-operations" aria-labelledby="test-your-operations-title">
      <h2 id="test-your-operations-title">Accept the operations your business actually uses</h2>
      <p>A sample authorization is a starting point. If the store captures after dispatch, the update must also preserve that later operation and its relationship to the original payment. If staff issue refunds or investigate pending transactions, those paths belong in the review too.</p>
      <p>Use the supported sandbox account and its documented test data. Keep test results separate from any specifically authorized live validation. The Cybersource sandbox simulates financial processing; it does not establish every condition of the live merchant account merely because the SDK can contact it.</p>
      <p>Follow each relevant result into the order and staff interface. Did the intended amount and currency survive? Is a pending operation still distinguishable from a completed one? Can the team recover an interrupted response using the original reference? A library call completing without an exception cannot answer those questions alone.</p>
      <p>Include the actual hosting and network arrangement where it matters. An HTTP client or authentication change can behave differently behind the deployed connection settings than on a developer’s laptop. Our <Link href="/company/blog/signed-payment-request-clock-proxy-body" prefetch={false}>signed request article</Link> explains why those differences need evidence rather than another customer card attempt.</p>
    </section>

    <section id="keep-maintenance-possible" aria-labelledby="keep-maintenance-possible-title">
      <h2 id="keep-maintenance-possible-title">Make the next upgrade easier to judge</h2>
      <p>Retain the accepted versions, affected operations and test results with the release. Record the configuration changes separately from the code change. Restoring an earlier package may not restore an earlier credential, gateway setting or external payment state.</p>
      <p>The fallback needs to be supported and usable, not simply old. Where an older version cannot safely resume work created by the update, agree another recovery before releasing. Pending payments remain business obligations while that decision is made.</p>
      <p>For Trolleys merchants, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff</Link> brings the account, environment and safe operation references together. Add the installed integration version when a release is relevant. Share diagnostic evidence through the appropriate channel without including credentials or customer card data.</p>
      <p>The acceptance record should let the next maintainer follow an order through the updated library and explain its result. Keep any operation that remains untested visible. That gives the merchant a basis for approving the change and the support team a starting point if an earlier payment needs investigation.</p>
    </section>
  </BlogArticlePage>;
}
