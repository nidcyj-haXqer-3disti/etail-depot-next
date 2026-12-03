import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyFulfillmentPaymentWaitArticle } from "./shopify-fulfillment-payment-wait-content";

export function ShopifyFulfillmentPaymentWaitPage() {
  return <BlogArticlePage article={shopifyFulfillmentPaymentWaitArticle}>
    <p>Suppose a merchant changes payment capture from checkout to fulfillment. The intention is reasonable: collect when the business sends the goods. The warehouse app has its own reasonable rule: begin work only when the order is paid.</p>
    <p>The next order is authorized, then waits. The app expects payment before fulfillment. The payment setting expects fulfillment before capture. Neither participant has to malfunction for the purchase to stop moving.</p>
    <p>Shopify explicitly identifies this incompatibility in its capture guidance. A payment setting therefore needs to be accepted as part of the store’s operating sequence, not as an isolated preference.</p>

    <section id="two-waiting-rules" aria-labelledby="two-waiting-rules-title">
      <h2 id="two-waiting-rules-title">Read the two rules together</h2>
      <p>Ask the fulfillment supplier which exact order state starts its work. Does it need Paid, can it accept an authorized order under the merchant’s agreed process, or does a person submit the request separately? Then identify which event sends the capture instruction and which system sends it.</p>
      <p>Shopify’s capture after fulfillment setting authorizes at checkout and captures when the entire order is fulfilled within the authorization period. Its documentation says that arrangement is incompatible with fulfillment apps requiring a paid order before starting. Capture per fulfillment carries the same compatibility warning, with separate plan and provider requirements.</p>
      <p>A successful card test can miss the conflict if the tester manually captures payment before asking the warehouse to continue. That proves a manually assisted sequence. It does not prove that the proposed automation can start on its own.</p>
      <p>The reverse problem is possible too: two systems can both consider themselves responsible for collecting. Shopify warns against combining its automatic capture with an app that also captures automatically. The design should identify one supported source of the instruction, alongside the systems that merely observe its result.</p>
    </section>

    <section id="an-honest-next-step" aria-labelledby="an-honest-next-step-title">
      <h2 id="an-honest-next-step-title">Give the order an honest next step</h2>
      <p>Resolve the sequence with the merchant, fulfillment supplier and payment team. A supported arrangement may collect before the fulfillment request, or permit a defined fulfillment step before collection. The choice must fit the goods, account terms and actual software. Shipping earlier or collecting earlier is a business decision with consequences for the customer.</p>
      <p>Do not manufacture the event the other system is waiting for. Marking an order paid does not itself collect money. Marking it fulfilled to provoke capture can misstate what happened to the goods and send an incorrect customer message. An automation that advances after a false status has not been repaired.</p>
      <p>If an order is already stuck, establish the current authorization, any capture attempt and the warehouse’s actual position before acting. Check for an unresolved payment request as well as the visible status. A new manual capture must not race with an instruction already in progress.</p>
      <p>Give the outstanding work a person and a deadline. The authorization still has its own expiry; waiting for another system does not extend it. Keep any supported manual intervention visible to the automation owner and verify its result before releasing the next action.</p>
    </section>

    <section id="test-the-transition" aria-labelledby="test-the-transition-title">
      <h2 id="test-the-transition-title">Prove the sequence before changing the working store</h2>
      <p>Use the approved test arrangement to follow one order from checkout authorization through the intended fulfillment request, fulfillment event and capture result. Preserve the order and payment references and the event that caused each transition. The evidence should show why the order advanced without an unexplained staff rescue.</p>
      <p>Then test an order that cannot progress normally, such as one whose goods are not ready. Confirm who notices it, what remains uncollected and how its authorization deadline is managed. Partial shipments need their own supported policy; our <Link href="/company/blog/split-warehouse-payment-responsibility" prefetch={false}>split warehouse article</Link> covers their amounts and remaining obligations.</p>
      <p>Keep older orders in the change plan. Shopify says automatic capture at fulfillment applies to orders placed after activation, so changing the setting does not put every order already in progress onto the new path. Staff need to recognize which rule applies to each group.</p>
      <p>For Trolleys merchants, confirm the payment side against the <Link href="/resources/shopify-gateway-integration" prefetch={false}>approved Shopify connection</Link>. The warehouse app still needs its own confirmation. The successful outcome is a sequence both suppliers can explain, with an honest next step for every order that waits.</p>
    </section>
  </BlogArticlePage>;
}
