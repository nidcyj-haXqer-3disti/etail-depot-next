import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooHposOrderHistoryArticle } from "./woo-hpos-order-history-content";

export function WooHposOrderHistoryPage() {
  return <BlogArticlePage article={wooHposOrderHistoryArticle}>
    <p>The first new order after a storage change is an obvious test. An older order awaiting a refund is just as important. The customer’s purchase continues to matter even though it was created before the store changed how it saves orders.</p>
    <p>WooCommerce High Performance Order Storage, usually called HPOS, uses dedicated order tables in place of the traditional WordPress posts storage. For the merchant, the practical question is whether everyone who works with an order can still find the right purchase, see its current state and complete the remaining work.</p>

    <section id="follow-the-order" aria-labelledby="follow-the-order-title">
      <h2 id="follow-the-order-title">Follow everyone who reads or changes the order</h2>
      <p>Start with the payment plugin, but keep going. An export, fulfillment connection, reporting extension or custom order screen may read the same record later. The gateway being compatible cannot establish that each of those other components uses the order correctly.</p>
      <p>Visa Acceptance Solutions documents HPOS support for its WooCommerce plugin. Confirm the exact installed plugin and release, then review the surrounding extensions and customizations. A different product bearing the Cybersource name is not interchangeable evidence of compatibility.</p>
      <p>WooCommerce’s extension guidance explains the underlying risk: code that reads the old WordPress tables directly can read an outdated order, while code that writes there can update data the working order no longer uses. A staff screen can therefore look familiar while supplying the wrong state to the next decision.</p>
      <p>Have the website team identify those readers and writers. The purpose is to find who must confirm compatibility, including the owner of a small custom snippet added years ago. A list of active plugin names alone can miss the code that prepares the dispatch export or changes an order after an external update.</p>
      <p>WooCommerce can block the storage switch when it identifies incompatible extensions. Treat that as an unresolved dependency. Removing the declaration, disabling an essential extension merely to pass the check or forcing the setting does not demonstrate that the work it performs remains correct.</p>
    </section>

    <section id="working-order-record" aria-labelledby="working-order-record-title">
      <h2 id="working-order-record-title">Establish which order record is current</h2>
      <p>During a transition, order data can exist in both storage systems. WooCommerce distinguishes the authoritative tables used for normal work from the secondary copy maintained by synchronization. Seeing a record in both places is not proof that both contain the latest change.</p>
      <p>WooCommerce requires pending synchronization to finish before switching which tables are authoritative. Ask the team to establish the current storage choice, synchronization status and any discrepancies. A completed initial copy does not excuse an unresolved later write.</p>
      <p>Compatibility mode is a transition arrangement, not a substitute for confirming how each extension accesses orders. The developer should verify the installed version’s behavior and repair unsupported access. The merchant needs an understandable result: the same order, references and current state reach the tools staff rely on.</p>
      <p>Keep a recoverable backup separately from this synchronization. A secondary copy that follows current writes serves a different purpose from a historical restore point. Agree how the team would recover from an unsuccessful change while preserving orders and operations that happened afterward.</p>
    </section>

    <section id="older-purchases" aria-labelledby="older-purchases-title">
      <h2 id="older-purchases-title">Test the work left on an earlier purchase</h2>
      <p>Build acceptance cases around the order’s remaining business task. In the supported test environment, create representative purchases before the storage change, then examine them afterward. Use test transactions belonging to that environment; a copied live reference is not permission to submit a refund or capture.</p>
      <p>An authorized order should retain the reference and information needed to determine its next permitted action. A partly refunded order should preserve the earlier return and remaining balance. An order with an uncertain payment should remain visibly unresolved rather than becoming a fresh collection opportunity because a field is missing.</p>
      <p>Have staff follow those cases through the tools they actually use. Locate the purchase from its ordinary search, inspect the payment history, perform the permitted test operation and compare the resulting gateway and order records. Include the report or fulfillment view that consumes the update. A correct admin screen cannot prove that an export sees the same change.</p>
      <p>Preserve operation identity as well as the total. An authorization, a capture and a refund are different events even when associated with one order. If an older reference disappears, investigate the storage or integration problem before manufacturing a replacement payment to make the screen look complete.</p>
    </section>

    <section id="change-and-recovery" aria-labelledby="change-and-recovery-title">
      <h2 id="change-and-recovery-title">Keep recovery tied to actual payment activity</h2>
      <p>For a Trolleys connection, the <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce guide</Link> explains matching order notes with Cybersource records. Keep that comparison in the acceptance work. Its WordPress.com setup instructions do not certify every host, extension or custom order process.</p>
      <p>Plan the change so the responsible team can account for activity during the transition. If recovery becomes necessary, establish which orders and payment operations occurred after the chosen restore point. Restoring older website data cannot undo a capture or refund already processed by the gateway.</p>
      <p>Do not repair a missing local result by repeating the financial action without checking its original outcome. Recover the relationship between the order and payment, and keep any unresolved purchase assigned to someone while the technical repair continues.</p>
      <p>The useful acceptance result includes both generations of orders: new purchases can be completed, and earlier purchases still carry the history and supported next actions the business owes them. That is the evidence that turns a storage change into a controlled improvement.</p>
    </section>
  </BlogArticlePage>;
}
