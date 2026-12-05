import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { pciDataFlowArticle } from "./pci-data-flow-content";

export function PciDataFlowPage() {
  return <BlogArticlePage article={pciDataFlowArticle}>
    <p>Imagine a store showing a developer its payment diagram. There is a customer, a checkout and a gateway. The drawing is tidy, familiar and still used in supplier conversations.</p>
    <p>Since it was made, the business has added a support platform, a reporting export and a contractor who helps maintain the store. None appears on the drawing. They may or may not handle card data. Nobody has asked the people responsible to establish which.</p>
    <p>The problem is not that the diagram needs more boxes. It needs to describe the current business well enough for someone to decide what belongs in the payment security review.</p>

    <section id="follow-the-information" aria-labelledby="follow-the-information-title">
      <h2 id="follow-the-information-title">Name what moves, not just where it goes</h2>
      <p>Begin with one actual way the customer pays. Ask the web team to show where payment details are entered, which service receives them and what returns to the store. Label the information on each connection. A full card number, a provider’s saved-payment reference and an order number are not interchangeable entries called “payment data.”</p>
      <p>Then follow the merchant’s work after the response. What reaches the order record, customer email, accounting export or support screen? A team that only receives a transaction reference should be able to say so. If a particular field or destination is unknown, record the question and its owner rather than drawing an arrow that quietly assumes the answer.</p>
      <p>Use the product’s documentation and a controlled review with approved test information to substantiate the flow. Do not gather live card numbers in a spreadsheet to make the diagram more convincing. The map describes types of information, systems and responsibilities; it should not become another sensitive-data store.</p>
      <p>Appearance is insufficient evidence. PCI SSC distinguishes masking a displayed card number from removing digits from stored information. A support screen that shows only the last few digits does not establish what its database, download or connected application retains. Ask about those destinations separately.</p>
      <p>The diagram should also distinguish an actual data path from access that can affect its security. A contractor’s administration connection may not carry a customer’s card number during ordinary work, but it can still matter to the assessment. PCI SSC’s scoping guidance includes connected systems and systems capable of affecting the cardholder data environment. Our <Link href="/company/blog/guest-wifi-payment-network-separation" prefetch={false}>network boundary article</Link> explains why an office label is not a scope decision.</p>
    </section>

    <section id="include-the-ordinary-work" aria-labelledby="include-the-ordinary-work-title">
      <h2 id="include-the-ordinary-work-title">Walk the map with the people doing the work</h2>
      <p>The developer knows what the application was designed to send. The support team knows what arrives when a customer cannot pay. Finance knows which export is saved each week. Bring those accounts together instead of asking one person to guess how the whole business operates.</p>
      <p>Walk through a completed purchase, a failed attempt and the relevant later work, such as a refund or dispute. Ask which records staff open, download or forward. This is not an assumption that every order record contains cardholder data. It is a way to establish which information actually moves and where an unnecessary copy could appear.</p>
      <p>Include destinations that are easy to forget: an export left on a laptop, a logging service collecting form fields or a backup of a system holding payment details. Establish whether those destinations contain account data rather than treating a reassuring screen as the answer. Give the responsible team a specific gap to verify without asking staff to circulate sensitive samples.</p>
      <p>If the review finds card details in an unintended channel, use the security procedure promptly. PCI SSC says the affected channel must either be brought within the protected environment or prevented from capturing and retaining that data, with existing information removed securely as appropriate. Do not forward it to demonstrate the problem. If compromise is suspected, preserve evidence through the incident process rather than improvising deletion.</p>
      <p>A provider belongs on the map for the service it actually performs. Establish what it receives, what it operates and what evidence supports the responsibilities it accepts. PCI SSC’s guidance on service providers requires the customer to understand and oversee that division. “Hosted by someone else” is not enough detail to tell the next employee who must answer a security question.</p>
    </section>

    <section id="review-the-next-change" aria-labelledby="review-the-next-change-title">
      <h2 id="review-the-next-change-title">Give the next change a place in the review</h2>
      <p>A new store, support connector or remote maintenance arrangement can change the map without changing the customer’s Pay button. Before launch, ask the owner of the change to identify new information, destinations and access. Have the person responsible for PCI scope determine the effect and involve the assessor or compliance contact where needed.</p>
      <p>Removing something deserves the same attention. Closing an old checkout does not prove its retained files, backups or administrative access have gone. Record what was retired, what remains for a legitimate purpose and who maintains the required protection. A smaller drawing should follow a verified change in the environment.</p>
      <p>Keep a dated version with its responsible owner, the evidence behind important boundaries and unresolved questions. PCI SSC’s scoping guidance treats continuing accuracy as the business’s responsibility. Agree how relevant changes reach that owner instead of rediscovering them only when the next assessment begins.</p>
      <p>For a Trolleys custom checkout using Cybersource Unified Checkout, show the server’s authenticated session request, the hosted payment fields and the verified result returning to the order workflow. The <Link href="/developers/api-reference" prefetch={false}>Checkout integration guide</Link> explains that connection. Add the store’s actual reporting and support paths to the map, and take unresolved service questions to <Link href="/company/contact#account-support" prefetch={false}>account support</Link>. The web team must establish what its own software receives and retains before the responsible adviser can determine scope.</p>
      <p>The best map earns its place in ordinary work. It helps a new supplier understand the boundary, lets a colleague question an unnecessary export and makes a proposed store change easier to assess. That is a more useful result than a drawing that looks complete because it stopped at the gateway.</p>
    </section>
  </BlogArticlePage>;
}
