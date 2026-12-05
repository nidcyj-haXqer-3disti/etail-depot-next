import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { digitalAccessEvidenceArticle } from "./digital-access-evidence-content";

export function DigitalAccessEvidencePage() {
  return <BlogArticlePage article={digitalAccessEvidenceArticle}>
    <p>Suppose a customer buys a design pack and says the files never opened. Support finds three access attempts beside the order and sends that number to the employee answering the chargeback.</p>
    <p>The employee opens the same link while signed in as the owner. Everything works.</p>
    <p>Neither observation explains what happened to the buyer. The counter may describe attempts to open a link, while the owner’s permissions conceal a restriction the customer encountered. Before using a digital record as evidence, establish what it records.</p>

    <section id="what-the-counter-counts" aria-labelledby="what-the-counter-counts-title">
      <h2 id="what-the-counter-counts-title">Find out what the counter counts</h2>
      <p>Shopify’s Digital Products app makes this distinction explicit for products delivered through external links. Selecting the button that opens a link counts toward its access limit. The app does not monitor the destination; an attempt can still count when deleted, moved or private content produces an error.</p>
      <p>In the design pack example, three attempts could therefore be three encounters with the same locked folder. The number is accurate. Calling it three successful deliveries would add a meaning the system did not record.</p>
      <p>Ask the person responsible for the delivery system what the event means in this store. Was an email sent, a button selected, a download requested, a file transfer recorded or a particular feature used? Keep the original event name with its explanation. Do not silently rename “link opened” as “product received” to make a screenshot easier to read.</p>
      <p>A later test has a useful but limited role. Testing through the customer’s supported access path can reveal a current permission problem. Fixing that problem today does not establish that access worked on the purchase date. Preserve the original complaint, relevant settings history and the time of the correction.</p>
      <p>The customer should not have to buy again to repair delivery of a paid order. Our <Link href="/company/blog/start-a-digital-product-business#delivery" prefetch={false}>digital product article</Link> covers the connection between the confirmed payment, the purchased item and its recovery path. For the dispute, that same connection needs to be understandable after the event.</p>
    </section>

    <section id="connect-access-to-this-purchase" aria-labelledby="connect-access-to-this-purchase-title">
      <h2 id="connect-access-to-this-purchase-title">Connect the event to this purchase</h2>
      <p>An account can contain a free sample, an older purchase and the disputed design pack. A login to that account does not identify which of those the person reached. Find the order, entitlement or asset reference that connects the recorded activity to the particular paid item.</p>
      <p>Keep the version visible too. A successful download of revised files after support replaced a broken package tells a different story from a successful download of the original package. Identify which record belongs before the complaint and which belongs after the repair. A later success should not erase the earlier failure.</p>
      <p>Stripe’s digital dispute guidance includes activity records with timestamps and available IP information. Such records need a business explanation: the account involved, the purchased item, the relevant action and when it happened. Preserve the original time zone when comparing the delivery service with the store or support system.</p>
      <p>Check whose activity appears. An employee testing access, an invited team member and the purchaser may all use the same product. Describe the known role rather than labeling every event as the cardholder’s action. A familiar account or network address alone does not settle who authorized the disputed payment.</p>
      <p>Provide relevant excerpts in the required submission format, with the connection explained. The reviewer should not need access to your administration screen. Keep unrelated users and activity out of the packet, while retaining the original records securely for follow up. Our article on <Link href="/company/blog/friendly-fraud" prefetch={false}>investigating a familiar customer’s dispute</Link> explains why a real login can still accompany a valid complaint.</p>
    </section>

    <section id="answer-what-went-wrong" aria-labelledby="answer-what-went-wrong-title">
      <h2 id="answer-what-went-wrong-title">A usable file can still be the wrong product</h2>
      <p>Now suppose the customer did download the design pack successfully. The complaint says it contained flattened images when the offer promised editable files. A transfer record helps establish delivery. It does not answer the complaint about what was delivered.</p>
      <p>Read the purchased description beside the delivered version and the customer’s actual explanation. A completed download does not measure satisfaction, establish that every promised component was included or demonstrate compatibility with software the offer claimed to support. The relevant product facts may be in the files and purchase description rather than the access log.</p>
      <p>If only one part of a package is disputed, identify that part and the original purchase arrangement. Do not invent a value for it after the complaint merely to reduce the amount at issue. Likewise, a recorded refund or replacement needs to be connected to this purchase and the case instructions.</p>
      <p>For a Trolleys merchant, bring the case, original payment and relevant delivery history to our <Link href="/company/contact#account-support" prefetch={false}>dispute support team</Link>. Trolleys, an Etail Depot service, helps organize the account response; your business supplies the product and access facts. Follow the actual deadline and required channel while any delivery problem is being resolved.</p>
      <p>In the design pack example, the most useful finding may be the permission setting that prevented access. Correcting it can help the customer and the next buyer. Keeping an honest record of what failed, what changed and what the customer could actually use gives the payment team something more valuable than a reassuring counter.</p>
    </section>
  </BlogArticlePage>;
}
