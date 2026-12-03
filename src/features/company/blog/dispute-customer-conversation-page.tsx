import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeCustomerConversationArticle } from "./dispute-customer-conversation-content";

export function DisputeCustomerConversationPage() {
  return <BlogArticlePage article={disputeCustomerConversationArticle}>
    <p>Customer service tells a buyer that a refund is being arranged. Finance, working from a different screen, begins defending the payment. The buyer then receives an automated message asking whether they are happy with the order.</p>
    <p>All three messages came from the same business. From the customer’s side, they suggest that nobody has read the conversation.</p>
    <p>An open chargeback gives the payment team a formal job to do. It does not make the customer’s question disappear. The business still needs one accurate account of what it has offered, what it has done and what remains unresolved.</p>

    <section id="answer-the-person" aria-labelledby="answer-the-person-title">
      <h2 id="answer-the-person-title">Answer the person, not just the case</h2>
      <p>Read the customer’s actual concern before replying. Someone asking where a promised credit went needs a different answer from someone who says the wrong item arrived. Stripe’s response guidance makes customer contact part of understanding the complaint, with the correspondence retained for the case. Contact is useful when it supplies an answer, rather than another request to repeat the whole story.</p>
      <p>Keep the reply proportionate. Identify the order, acknowledge the specific question and explain the fact your team can verify. If the refund is awaiting review, say that. If a replacement has shipped, give the supported shipment information. Neither event should be described as confirmation that the card issuer’s case is closed.</p>
      <p>There is room to acknowledge frustration without deciding the claim in advance. “You were told the credit had been sent, and we are checking that message against the payment record” is more useful than insisting the system is correct. It identifies the inconsistency the business will investigate. It does not promise a credit that nobody has located.</p>
      <p>An angry message can still contain the most important fact in the file. Preserve its relevant content and separate it from staff interpretation. A note that says “customer abusive, wants money” may omit that the customer supplied a return tracking number and a copy of the refund promise. Neither their tone nor the employee’s frustration establishes what happened to the purchase.</p>
      <p>Give the customer a responsible contact and a realistic time for the next update. That is a commitment your business can manage. A date by which the issuer will decide, or the customer’s bank will display money, may not be. If the investigation is unfinished at the promised update time, explain what is still being checked rather than letting silence replace the commitment.</p>
    </section>

    <section id="agree-before-promising" aria-labelledby="agree-before-promising-title">
      <h2 id="agree-before-promising-title">Agree internally before promising anything else</h2>
      <p>The customer contact does not have to be the person submitting the dispute response. Those people do need the same history. Connect the support ticket to the correct merchant account, original payment and case reference. Include promises made before the chargeback, not just messages sent after finance opened its file.</p>
      <p>Read the exact promise. An offer to inspect a returned item differs from an agreed refund; a refund request differs from a processed credit. Preserve who said what, when and in response to which message. If a colleague made a commitment that the payment process cannot currently fulfill in that way, escalate it and correct the explanation honestly. Deleting the promise from the case note does not delete the customer’s copy.</p>
      <p>Before another payment action, check the case status and any money already returned. Visa’s guidance asks for refund records tied to the disputed transaction when that response is applicable. A support status reading “resolved” cannot supply the amount, date and payment reference. Coordination matters especially when the store, finance team and issuer process can each affect the same purchase.</p>
      <p>A proposed remedy also needs a clear scope. Is the business replacing the item, refunding one missing component or accepting the disputed amount through the case process? Record the customer’s response without turning silence into agreement. Our <Link href="/company/blog/repair-replacement-chargeback-evidence" prefetch={false}>repair and replacement article</Link> follows the difference between offering a remedy and establishing that it worked.</p>
      <p>Avoid making the customer responsible for repairing your internal handoff. They should not have to persuade support and finance to read each other’s records. Nor should an otherwise owed remedy be withheld simply to pressure them into abandoning a valid dispute. Confirm the permitted payment route with the provider and explain what the business can actually do.</p>
    </section>

    <section id="keep-both-conversations-moving" aria-labelledby="keep-both-conversations-moving-title">
      <h2 id="keep-both-conversations-moving-title">Keep the customer conversation and the case moving</h2>
      <p>A constructive exchange may resolve a misunderstanding. It does not replace a formal response where one is required. Stripe explicitly warns that a customer’s withdrawal can still end in a loss if the merchant has not submitted evidence. Follow the instructions and deadline for your actual account rather than waiting for a friendly conversation to update the case automatically.</p>
      <p>Keep any later customer statement in its original context and share relevant material through the permitted response channel. Visa’s guidance makes the use of withdrawal evidence dependent on the dispute condition. Do not rewrite a message accepting a replacement as a statement that the customer accepts every charge or has withdrawn every complaint.</p>
      <p>For Trolleys merchants, <Link href="/services/disputes" prefetch={false}>our dispute support team</Link> can help connect the claim, payment and response requirements. Trolleys, an Etail Depot service, supports the account process. Your team remains the source of the purchase history and customer commitments. Bring a specific uncertainty to <Link href="/company/contact#payment-review" prefetch={false}>account support</Link>, while one person keeps the customer informed.</p>
      <p>The closing message should describe the confirmed result and any remaining action. A case decision may settle the payment process while a promised repair is still outstanding. Keeping those responsibilities visible is how the business finishes the conversation it started.</p>
    </section>
  </BlogArticlePage>;
}
