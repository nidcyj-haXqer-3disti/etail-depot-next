import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentReplyAiArticle } from "./payment-reply-ai-content";

export function PaymentReplyAiPage() {
  return <BlogArticlePage article={paymentReplyAiArticle}>
    <p>The refund conversation has become tense. A colleague knows what the payment record says but wants help explaining it clearly. They open a workplace AI tool and consider dropping in the whole support thread.</p>
    <p>The useful job is writing a better explanation. The proposed upload could include the customer’s address, attachments, internal notes and details supplied during an earlier payment problem. None becomes necessary just because the tool accepts a file.</p>
    <p>The business can make this easier for staff by deciding how writing assistance fits the support process before a difficult conversation creates pressure to improvise.</p>

    <section id="draft-the-explanation" aria-labelledby="draft-the-explanation-title">
      <h2 id="draft-the-explanation-title">Give the writing task its own brief</h2>
      <p>Start with the kind of explanation needed. A reusable example might ask for clear wording about a refund that has been submitted, while leaving its amount, reference and timing as placeholders for staff to complete from verified records. It does not need a real customer’s message, a banking screenshot or the merchant’s dashboard.</p>
      <p>Use an approved tool and a fictional example that contains no customer information. The FTC recommends fictitious information where real personal data is unnecessary for training or development. For an ordinary writing exercise, the same practical choice lets the team work on tone and clarity without distributing a real payment case.</p>
      <p>Removing a name from the top of a thread is not a complete review. Attachments, quoted messages and unusual purchase details may still reveal the customer. Asking the AI to remove sensitive details after uploading the original also comes too late to prevent that first disclosure. A fresh, general example is often easier to control than a supposedly cleaned copy of a complicated case.</p>
      <p>Keep full card details, security codes and payment credentials out of general workplace AI tools. PCI SSC prohibits merchants from retaining security codes after authorization, even encrypted. A prompt history or generated summary is not a permitted exception. The business’s approved payment route remains the place for the customer to provide payment information.</p>
    </section>

    <section id="review-the-connection" aria-labelledby="review-the-connection-title">
      <h2 id="review-the-connection-title">An automatic summary still sends information somewhere</h2>
      <p>The next proposal may be to connect AI directly to support tickets so staff no longer copy them. That changes the question from one employee’s draft to an ongoing flow of customer information. Review which records the connection can read, including attachments and earlier messages, before turning it on.</p>
      <p>Ask the service owner to establish the terms and settings for the actual product and business account. Can the supplier retain inputs, use them to improve a model or share them with another provider? Who can retrieve the conversation or its output, and how are removal requests handled? Obtain clear answers for the proposed use rather than assuming that a paid account or a training setting answers every question.</p>
      <p>The FTC has specifically warned AI suppliers to honor their privacy and confidentiality commitments. That makes the actual commitment worth reading. It does not establish that every AI product handles information identically or that your business has approved this particular connection.</p>
      <p>Map the new destination with the people responsible for support, security and privacy. If card data could reach it, have the responsible PCI team assess that flow before use. Our <Link href="/company/blog/card-data-flow-changing-pci-scope" prefetch={false}>data flow article</Link> explains why a new office tool can matter even when checkout looks unchanged.</p>
      <p>If sensitive card information has already been sent, stop further copying and use the security procedure promptly. Report where it went without pasting it into another message. The responsible team needs to address the receiving service and any copies through the applicable cleanup or incident process. Deleting the visible conversation alone should not be treated as proof that every copy has gone.</p>
    </section>

    <section id="verify-the-reply" aria-labelledby="verify-the-reply-title">
      <h2 id="verify-the-reply-title">The payment record must remain the source of the answer</h2>
      <p>A clear sentence can still describe the wrong payment state. Before sending the reply, the authorized employee should confirm the actual result in the approved account tools and check the amount, currency, customer, reference and next action. Add necessary case details only within the approved support process.</p>
      <p>Pay particular attention to promises. A draft saying that a refund has reached the buyer is stronger than a record saying it was submitted. A sympathetic sentence offering another refund does not create permission to issue one. The employee responsible for the case must keep the wording within the confirmed facts and their authority.</p>
      <p>For Trolleys merchants, check the original payment in the correct store’s Cybersource account before describing its result. If it remains unresolved, give <Link href="/company/contact#account-support" prefetch={false}>account support</Link> the store, account and payment references. Then use writing assistance to explain the verified answer. A polished draft cannot fill a gap in the transaction record.</p>
      <p>The customer needs a reliable answer expressed clearly. Giving the writing tool a smaller, well defined job helps the employee deliver both.</p>
    </section>
  </BlogArticlePage>;
}
