import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentNetworkBoundaryArticle } from "./payment-network-boundary-content";

export function PaymentNetworkBoundaryPage() {
  return <BlogArticlePage article={paymentNetworkBoundaryArticle}>
    <p>A customer asks for the Wi-Fi password. The employee points to a card on the counter. Nearby, the payment reader is connected and taking sales. The office computer, receipt printer and a few personal phones also use the building’s internet.</p>
    <p>Nothing in that scene tells the owner which devices can communicate with one another.</p>
    <p>It is reasonable to expect the installer to handle the network. It is also reasonable to ask what was installed. “We made a guest network” is the beginning of that answer, not the evidence that payment systems are separated from everything else.</p>

    <section id="who-can-reach-checkout" aria-labelledby="who-can-reach-checkout-title">
      <h2 id="who-can-reach-checkout-title">Start with what can reach checkout</h2>
      <p>The FTC recommends limiting a business network to devices the business owns, operates or manages, and providing separate access for guests and personal devices. A merchant should be able to explain how that separation works in the actual installation without having to become a network engineer.</p>
      <p>Begin with the equipment used for payment. Identify the reader, sales application, relevant computers and provider connection. Ask the installer which communications are necessary and which other devices are prevented from reaching those systems. A different wireless network name is a useful label, but the controls behind it determine the separation.</p>
      <p>An office computer deserves a closer look than its location suggests. It might only run payroll, or it might manage the payment application, provide remote support or connect to the same unrestricted network. Those are materially different relationships. The room a computer sits in does not establish its payment security role.</p>
      <p>PCI SSC explains that connected workstations can bring a wider network into PCI DSS scope when effective segmentation is absent. Where segmentation is used to reduce scope, its effectiveness must be verified. That is a reason to have the actual environment assessed, not a claim that every office computer always needs an identical set of controls.</p>
      <p>A merchant can ask a concrete question: if a guest device or ordinary office workstation were compromised, what prevents it from reaching or affecting the payment environment? The answer should identify controls that have been checked. It should not depend on everyone promising to use the network carefully.</p>
      <p>The same reasoning applies to vendor access. A contractor may need a supported way to maintain checkout. That does not mean every device at the contractor’s business needs unrestricted access. Establish the approved connection, the permitted work and who removes access when it is no longer needed.</p>
      <p>Keep the diagram simple enough to maintain. The useful record shows the payment components, other network groups, required connections and the people responsible for changes. Do not put passwords or private access credentials on a diagram circulated to staff or suppliers.</p>
    </section>

    <section id="working-is-not-separated" aria-labelledby="working-is-not-separated-title">
      <h2 id="working-is-not-separated-title">A successful payment proves something different</h2>
      <p>There are two acceptance questions for a network change. Can the payment setup communicate as intended? Are the unnecessary paths restricted as intended? Completing a purchase answers part of the first question. It does not establish the second.</p>
      <p>Overly broad restrictions can break a legitimate connection too. Adyen’s terminal documentation distinguishes local communication between a POS application and reader from a cloud arrangement. It recommends a network dedicated to POS communications and describes the connections its particular integration requires. The right design preserves those required paths while separating unrelated access.</p>
      <p>Have the network professional and payment supplier agree the configuration for the actual product. Do not copy port settings from an unrelated terminal or disable security controls because the first test fails. A fix that simply makes every device reachable may restore sales while undoing the separation the business asked for.</p>
      <p>Ask for the results of both functional and security verification, with any unresolved exceptions explained. Decide who keeps the equipment updated and who reviews changes. Installing another printer, replacing a router or adding a support connection should not silently change the payment boundary.</p>
      <p>Plan an outage response within that arrangement. An employee’s personal hotspot, the venue’s guest network and a provider-supported cellular connection are not interchangeable choices. Confirm the permitted fallback before it is needed. Our <Link href="/company/blog/offline-credit-card-processing" prefetch={false}>offline payment article</Link> explains the separate financial risk when a supported device stores payments for later processing.</p>
      <p>Restoring connectivity also does not resolve every payment attempted during an interruption. Keep the original order references and follow the supplier’s process for uncertain results. Staff should not collect again simply because the screen is working now.</p>
      <p>The investment is not necessarily another internet subscription. Separation can depend on the architecture and configuration of equipment already in use. Have a qualified professional determine what the business needs and what evidence establishes it; neither a second router nor a more expensive service is an automatic compliance result.</p>
      <p>For Trolleys merchants, confirm the approved payment connection before adding physical acceptance or changing the account’s use. Network installation and terminal configuration belong with the responsible suppliers for that setup. Trolleys’ public integration guidance does not establish an included onsite network service.</p>
      <p>The guest can still have a convenient connection. The staff can still finish a sale. The owner should also have a clear answer about what keeps those activities separate, and someone accountable for keeping it that way.</p>
    </section>
  </BlogArticlePage>;
}
