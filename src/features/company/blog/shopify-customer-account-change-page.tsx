import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyCustomerAccountChangeArticle } from "./shopify-customer-account-change-content";

export function ShopifyCustomerAccountChangePage() {
  return <BlogArticlePage article={shopifyCustomerAccountChangeArticle}>
    <p>The new account page recognizes the test customer, displays the store’s logo and opens an order history. The team calls the migration complete.</p>
    <p>Now imagine the next customer arriving for a different reason. They have an unpaid order to finish, credit from an earlier return or a payment method to update for an existing subscription. Entering the account is the beginning of their task. A successful sign in does not establish that the task survived the change.</p>

    <section id="bring-an-existing-task" aria-labelledby="bring-an-existing-task-title">
      <h2 id="bring-an-existing-task-title">Bring an existing customer task to the review</h2>
      <p>Start with the account work customers already use. Choose representative cases with known expected records, using an appropriate test setup. An empty new profile can verify the entrance while revealing little about the obligations already attached to returning buyers.</p>
      <p>For an unpaid order, establish the amount still due and the supported way the customer should pay it. Shopify describes outstanding balances and Pay now routes in customer accounts, with separate instructions for manual payment methods. Follow the route to checkout and back to the original order. A newly successful purchase elsewhere in the store does not prove that the old balance can be completed correctly.</p>
      <p>For a customer with store credit, verify the correct customer record, currency and available balance before beginning. Shopify’s credit access depends on using customer accounts or Shop Pay, and the balance must match the checkout currency. Test the supported combination with another payment method when there is a remainder. The <Link href="/company/blog/store-credit-and-card-order-payments" prefetch={false}>store credit article</Link> explains why the card record alone cannot account for that purchase.</p>
      <p>These cases give the migration a concrete acceptance standard. The customer can reach the right task, see the right amount and finish through a supported process. A page showing familiar information is only part of that evidence.</p>
    </section>

    <section id="check-the-entitlement" aria-labelledby="check-the-entitlement-title">
      <h2 id="check-the-entitlement-title">A familiar screen does not establish the available payment features</h2>
      <p>Keep a store account, an accelerated checkout profile and a saved payment arrangement distinct. A customer may recognize all three as ways the shop remembers them, but changing the sign in experience does not make their permissions or credentials interchangeable.</p>
      <p>Shopify’s general saved payment methods feature in customer accounts has an Enterprise offering requirement. Its guidance separately describes payment methods associated with subscriptions or preorders. Neither a visible profile page nor the ability to sign in establishes that every store can save cards for ordinary future purchases.</p>
      <p>If the business offers subscriptions through a confirmed supported arrangement, test the existing subscriber’s permitted payment update with the responsible app. Verify which agreement receives the change and what the customer sees afterward. Do not use an ordinary new purchase to stand in for that result. Our <Link href="/company/blog/shopify-subscription-payment-provider" prefetch={false}>Shopify subscription compatibility article</Link> explains why the app, provider and payment method must be considered together.</p>
      <p>A missing control may therefore concern eligibility, app placement or the account experience rather than a failed card connection. Give the responsible supplier the particular customer task and expected supported behavior. Asking only why the new page looks different leaves the payment question unanswered.</p>
    </section>

    <section id="accept-the-whole-journey" aria-labelledby="accept-the-whole-journey-title">
      <h2 id="accept-the-whole-journey-title">Accept the journey beyond sign in</h2>
      <p>Shopify manages current customer accounts separately from the theme. Its upgrade guidance calls for reviewing existing customizations, replacing them through supported features or apps and testing the new account experience. Custom sign in routes and older account automations also need review; copying the storefront appearance does not establish that those behaviors transferred.</p>
      <p>Follow the actual account links the customer will receive and each sign in option the store offers. Verify that the customer reaches their own records, can return from checkout or an approved payment update, and receives an understandable result. Keep guest purchasing available where the business supports it rather than making the migration create an unintended new purchase requirement.</p>
      <p>Use the provider’s supported testing process for payment actions and agree any live validation separately. If a return is interrupted, investigate the existing operation before prompting another collection. An account page that forgets the last screen should not make the merchant forget the payment.</p>
      <p>Record what was verified and which app or team owns anything unfinished. For Trolleys, the <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify connection</Link> still depends on the approved account and enabled methods. Accepting the customer account change means the buyer can continue the work they came to do through that supported arrangement.</p>
    </section>
  </BlogArticlePage>;
}
