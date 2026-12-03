import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { reorganizationRecordsArticle } from "./reorganization-records-content";

export function ReorganizationRecordsPage() {
  return <BlogArticlePage article={reorganizationRecordsArticle}>
    <p>After a merger, finance wants one view of the business. A customer asking for a refund needs something more specific: the record of the sale made before the merger.</p>
    <p>Both views are legitimate. Trouble starts when the drive to make reporting consistent removes the distinctions staff need to handle the original orders.</p>
    <p>The same problem appears when a division becomes independent. A new organization chart can explain who owns the business today without explaining who took a particular payment yesterday.</p>

    <section id="new-structure-old-records" aria-labelledby="new-structure-old-records-title">
      <h2 id="new-structure-old-records-title">The new organization chart is only the starting point.</h2>
    <p>Record which legal entities continue, which are newly formed and which businesses will sell each product after the effective date. Have the responsible advisers establish the structure and dates. Keep proposed arrangements identifiable until they take effect.</p>
    <p>Even the tax-identifier answer varies. The IRS distinguishes a surviving corporation after a merger from a merger that creates a new corporation. That distinction does not decide whether a merchant account can continue, but it shows why the word merger is too broad to answer the question.</p>
    <p>For a division becoming independent, identify when it stops selling as part of the original company and begins selling as its own entity. Shared branding, staff or premises do not make the new company the same merchant. Trolleys’ <Link href="/resources/merchant-account-setup#additional-mid" prefetch={false}>additional-location process for another DBA under the same LLC or corporation</Link> should not be assumed to cover a separate legal company.</p>
    <p>Present the proposed seller, website, bank destination and account relationships to Trolleys. Confirm the necessary applications, consents and effective dates before moving payment activity between them.</p>
    </section>

    <section id="the-record-that-survives" aria-labelledby="the-record-that-survives-title">
      <h2 id="the-record-that-survives-title">Keep the history more precise than the management report.</h2>
    <p>A consolidated dashboard can help the new finance team. It should combine results without rewriting their origin. Keep the original merchant account, transaction reference, order and seller underneath any new reporting label. If a report groups both companies under the surviving business, staff should still be able to work backward from that total to the account that took a particular payment.</p>
    <p>Consider a deposit collected before a division becomes independent, with the work completed afterward. A new organization chart tells support where the division now belongs. It does not tell them where to find the deposit or how an authorized refund would be handled. Agree that treatment under the transaction documents, account terms and applicable law, then connect the operational answer to the order. Staff should not have to interpret the whole restructuring agreement each time that customer calls.</p>
    <p>A split creates a second tension: enough history must remain accessible to resolve earlier sales without giving every successor access to the whole former business. Define the authorized route to those records before dividing the systems. Copying the entire old database can give a successor information outside its remit; removing every historical connection can leave a team unable to explain its inherited work. Preserve required records while limiting each team to information it is entitled to use.</p>
    <p>Bank changes, account permissions and technical configuration have their own verification steps. A finance spreadsheet allocating revenue cannot authorize the gateway to route it differently. Resolve those steps as part of the reorganization plan, with a named person responsible for each handoff.</p>
    <p>A customer should not need to understand the reorganization to get an answer about an old order. That is why the detail beneath the consolidated total matters: it preserves the route from a familiar receipt to the person authorized to act on it.</p>
    </section>
  </BlogArticlePage>;
}
