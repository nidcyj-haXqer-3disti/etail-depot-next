import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { agentStoreAccessArticle } from "./agent-store-access-content";

export function AgentStoreAccessPage() {
  return <BlogArticlePage article={agentStoreAccessArticle}>
    <p>A recognized shopping agent asks for a trade price. The request looks useful: a customer wants to place an order without calling the sales desk.</p>
    <p>Before answering, the store needs to establish whose price this is. The agent’s identity and the buyer’s commercial relationship answer different questions. Confusing them can turn a convenient new sales route into a way of exposing private terms.</p>
    <section id="a-recognized-visitor" aria-labelledby="a-recognized-visitor-title">
      <h2 id="a-recognized-visitor-title">Recognition opens a conversation</h2>
      <p>Consider a supplier that sells at public prices and offers negotiated prices to approved business customers. An automated visitor identifies itself as a shopping agent and asks for the price agreed with a particular buyer. Serving that request is an account decision, not simply a better version of product search.</p>
      <p>The store needs a dependable way to recognize the agent and, separately, the customer it represents. A business name in a message is not enough. Neither is an email address pasted into a request. The proposed connection must establish the relevant relationship through its supported verification process.</p>
      <p>Visa’s Trusted Agent Protocol describes signed information for recognizing agents, consumer context and payment interactions. Its merchant specification also describes using verified information to control or limit an interaction. It does not say that a familiar agent name makes every request appropriate. Have the responsible web team verify the actual signals before changing how the store responds.</p>
      <p>Keep protection against abuse in place. An agent may be allowed to read product availability without being allowed to make repeated payment attempts or retrieve orders. Recognition can inform that decision; it should not become a shortcut around the store’s controls.</p>
    </section>
    <section id="the-price-belongs-to-a-buyer" aria-labelledby="the-price-belongs-to-a-buyer-title">
      <h2 id="the-price-belongs-to-a-buyer-title">A private price belongs to a particular relationship</h2>
      <p>A customer may have a price for one account, location, quantity or contract period. Even after identifying the represented buyer, the store must apply the same commercial conditions it would apply when that buyer orders directly. Permission to see a catalogue also differs from authority to place an order for the company.</p>
      <p>Ask your web team to demonstrate this with two test customers that have different agreements. Each should receive only its permitted price. Switching the account identifier in a request must not reveal the other customer’s offer. OWASP’s authorization guidance recommends checking permissions on every request and limiting access to what the task needs.</p>
      <p>The same boundary must hold when a price is reused. A response generated for an approved customer should not later appear in a public product feed or another shopper’s session. Have the technical team inspect shared caches and generated summaries, as well as the page shown during the demonstration. A correct first screen does not establish where its information goes next.</p>
      <p>Preserve the conditions attached to an offer. A negotiated price expiring on Friday is not an indefinite price because an agent saved it on Thursday. Our <Link href="/company/blog/preserve-agreed-price-payment-recovery" prefetch={false}>article on preserving an agreed price</Link> follows the related problem when a payment needs another attempt. Confirm the current offer from the merchant’s record before collecting it.</p>
    </section>
    <section id="only-the-needed-information" aria-labelledby="only-the-needed-information-title">
      <h2 id="only-the-needed-information-title">Give the task an answer, not the whole account</h2>
      <p>An agent checking whether an order shipped may need an authorized order status. It does not follow that it needs the customer’s full purchase history, internal risk notes or every delivery address. Specify the information needed for each supported task and the destination permitted to receive it.</p>
      <p>Payment information deserves its own route. Use the payment credential and token flow supported by the approved integration. Do not solve an incomplete agent connection by copying card details, security codes or gateway credentials into a general conversation. The people responsible for security and PCI scope should review any new destination for payment data before it is used.</p>
      <p>AP2’s security and privacy guidance distinguishes information required for checkout from information required for payment and describes selective disclosure. That design principle is useful: participating in the purchase does not make every party an appropriate recipient of everything known about it. The actual connection still needs its own access and data handling review.</p>
      <p>For Trolleys merchants, the buyer’s store permissions are separate from staff access to payment administration. Authorized staff use Back Office for assigned MIDs and Cybersource Business Center for the selected store’s gateway records and settings, as the <Link href="/developers/getting-started#portal-access" prefetch={false}>portal access guide</Link> explains. A shopping agent should not receive those staff credentials to look up a customer’s order. Review any proposed agent connection separately; existing portal access does not establish support for it.</p>
      <p>The supplier should be able to welcome a new way of ordering without turning a private customer relationship into public information. A useful agent connection preserves that boundary while making the authorized task easier.</p>
    </section>
  </BlogArticlePage>;
}
