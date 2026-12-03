import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyPaymentAppUpdateArticle } from "./shopify-payment-app-update-content";

export function ShopifyPaymentAppUpdatePage() {
  return <BlogArticlePage article={shopifyPaymentAppUpdateArticle}>
    <p>A store owner forwards a payment app notice to the developer with a short request: please take care of this. The developer can inspect the integration and prepare the work. The notice may still ask for a decision that belongs to the business, such as reconnecting its payment account.</p>
    <p>The useful response begins by identifying that decision. An update can be ordinary supplier maintenance, a required merchant action or a change that affects how another tool recognizes a sale. Treating every notice as the same kind of work makes it easy to miss the part nobody else can complete.</p>

    <section id="what-the-notice-requests" aria-labelledby="what-the-notice-requests-title">
      <h2 id="what-the-notice-requests-title">Read the action the notice actually requests</h2>
      <p>Shopify assigns the maintenance of third party apps to their developers. Merchants do not need to approve every ordinary software revision manually. Ask what has changed and whether the installed arrangement requires an action by the store.</p>
      <p>There is a specific exception worth recognizing: Shopify documents notifications in Payments for stores that still need to update a third party payment integration. An affected merchant may need to install the provider’s payment app and reconnect the payment account. Read the current notice and provider instructions for that store rather than applying an old migration announcement to every installation.</p>
      <p>Preserve the requested action and its owner in the work plan. If the notice requires reconnection, assigning the developer to “check the app” leaves the decisive step ambiguous. If it concerns supplier maintenance, repeatedly reinstalling the payment connection can create work without addressing the stated issue.</p>
    </section>

    <section id="merchant-account-decision" aria-labelledby="merchant-account-decision-title">
      <h2 id="merchant-account-decision-title">Keep the account decision with its owner</h2>
      <p>The person approving the connection should know which store, business and provider account it will join. A browser already signed into a provider portal is convenient, but the remembered account still needs to be the intended one. Resolve an unfamiliar account or organization label before continuing.</p>
      <p>Cybersource’s Shopify setup includes authentication to Business Center and an onboarding agreement that enables the connection. For Trolleys merchants, the <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify guide</Link> explains the account details and owner responsibilities for that supported setup. Portal access, the correct merchant account and permission to connect the store need to line up.</p>
      <p>Read requested app access and payment terms as separate decisions. Permission to install or operate an app does not by itself establish approval for a different merchant account, new payment methods or changed commercial terms. A developer can prepare and explain the connection without deciding those matters for the business.</p>
      <p>The same care applies to activation choices. Match the enabled methods and capture behavior to the approved arrangement. A visible setting for an optional service does not establish that the account has that service. Ask the provider to resolve uncertainty before making the new setup the store’s working route.</p>
    </section>

    <section id="what-the-store-receives" aria-labelledby="what-the-store-receives-title">
      <h2 id="what-the-store-receives-title">The new connection must still explain the sale</h2>
      <p>Imagine an order export that sends payment references to the team handling returns. Checkout works after the update, but the exported reference no longer finds the payment. The installation succeeded while a later business task became harder.</p>
      <p>This is a concrete concern for integration changes. Cybersource’s Shopify migration documentation describes changes in identifier visibility and the use of Shopify payment references. A tool built around a previous gateway identifier can need attention even when the customer sees a familiar checkout.</p>
      <p>Have the people using those records review an actual supported test result. Can customer service locate the payment? Can finance connect it to the order? Can the fulfillment tool distinguish the payment state it is supposed to act on? The answer should come from the resulting records, not an assumption that the same app name produces identical data.</p>
      <p>Shopify recommends testing connected tools such as enterprise resource planning and subscription apps during the provider update. Include only services the store actually uses and is approved to run. A successful ordinary purchase cannot establish that every separate recurring or administrative workflow is supported.</p>
    </section>

    <section id="finish-the-change" aria-labelledby="finish-the-change-title">
      <h2 id="finish-the-change-title">Finish with the purchase and its later obligations</h2>
      <p>Choose a quieter period with the responsible staff available. Shopify recommends that timing and, where available, testing the integration in a test store first. Keep the environment explicit: Cybersource provides separate Shopify test and production apps. A test connection does not become the live one merely because the store design is ready.</p>
      <p>For the required Shopify update flow, removal of the notification indicates that the update process completed. The merchant’s acceptance still needs evidence of the intended order, payment account and downstream records. Any live payment check should be separately authorized and use the approved live procedure.</p>
      <p>Preserve access and references needed for older payments, pending operations and returns. Ask how the supported process handles those obligations after the change. A new connection should not leave staff guessing which history applies to a customer whose purchase came before it.</p>
      <p>Finish by recording what was connected, what was verified and who owns any remaining exception. The useful completion message is that the merchant’s purchase and support work still function through the approved connection, with evidence the business can inspect.</p>
    </section>
  </BlogArticlePage>;
}
