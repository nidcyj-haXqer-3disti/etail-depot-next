import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achMicrodepositAbuseArticle } from "./ach-microdeposit-abuse-content";

export function AchMicrodepositAbusePage() {
  return <BlogArticlePage article={achMicrodepositAbuseArticle}>
    <p>The store has not sold anything unusual. The bank verification system has become much busier.</p>
    <p>That difference is worth noticing. A stream of tiny verification entries can sit outside the reports a business normally uses to watch sales, even though it is real activity involving real bank accounts.</p>
    <p>Waiting for a large failed payment misses the earlier question: why is this part of the checkout being used so differently?</p>
    <section id="small-is-not-harmless" aria-labelledby="small-is-not-harmless-title">
      <h2 id="small-is-not-harmless-title">The amount is small. The pattern matters.</h2>
      <p>Microdeposit verification is easy to treat as a preliminary screen, somewhere before the serious payment controls begin. Nacha’s explanation makes the important point: these entries move real money through the ACH Network, even when the amounts are tiny.</p>
      <p>The relevant question is not only whether one entry is large enough to hurt the business. It is whether the process is behaving like genuine customers verifying accounts for real purchases.</p>
      <p>Nacha requires commercially reasonable fraud detection for Micro-Entries, including monitoring sent and returned volumes. Its guidance describes establishing normal activity and recognizing departures from it. That does not mean every entry needs a manual investigation, nor does it create one universal return threshold for this verification process.</p>
      <p>For a merchant, a practical starting point is to connect verification activity to the customer journey. If requests climb sharply while completed orders do not, someone should look into the difference. A product problem, repeated customer confusion and malicious activity need different responses, but none is explained by a reassuringly small transaction amount.</p>
    </section>
    <section id="one-owner-for-the-pattern" aria-labelledby="one-owner-for-the-pattern-title">
      <h2 id="one-owner-for-the-pattern-title">Give the pattern an owner</h2>
      <p>A bank connection vendor may run controls that store staff cannot see. Your web team may see repeated sessions. Customer support may receive complaints about unexpected tiny deposits. Finance may see returned entries. Each team can hold part of the same event.</p>
      <p>Agree who brings those observations together and who can contact the provider. Record the expected support route before a surge occurs. An alert without a responsible person can sit untouched while everyone assumes the other party is handling it.</p>
      <p>Review the provider’s supported monitoring of repeated account use, request frequency and returns. The goal is to recognize a departure from the normal business pattern, not to publish the exact settings that determine whether an attempt is allowed.</p>
      <p>Changes to those controls need a deliberate owner too. A campaign might legitimately increase verification traffic. An integration error might create duplicate requests. Simply relaxing the controls to make an alert disappear leaves both questions unresolved.</p>
      <p>Preserve enough information for a useful provider investigation: relevant request references, times, the store involved and the observed change in activity. Keep raw bank details and access credentials out of ordinary team chat. A clean incident record is more useful than an unrestricted export of customer information.</p>
    </section>
    <section id="help-without-defeating-the-check" aria-labelledby="help-without-defeating-the-check-title">
      <h2 id="help-without-defeating-the-check-title">Support should help the customer, not answer the test</h2>
      <p>A customer who cannot complete verification deserves help. That does not require an agent to tell them the value they are supposed to find or to mark the account verified because the caller sounds credible.</p>
      <p>Explain where the supported process asks the customer to look and how to resume it securely. If attempts are exhausted or the request has expired, use the provider’s approved recovery process. Opening fresh requests simply to get around a limit undermines the purpose of that limit.</p>
      <p>Keep banking passwords and login codes out of the conversation. Where bank sign-in is part of the supported method, it belongs in the recognized bank or provider flow, with the customer in control. Do not turn remote support into permission to watch the customer’s banking session.</p>
      <p>The same boundary applies when details need correcting. Send the customer to the secure update route and confirm the request through the established relationship. An ordinary email containing new account numbers should not become an instruction to replace the saved payment account.</p>
      <p>If a customer sends a screenshot, first determine whether your own records can answer the question. Do not distribute a verification code, balance or unrelated transactions with the support ticket. Our <Link href="/company/blog/unfinished-ach-bank-verification" prefetch={false}>verification recovery article</Link> focuses on getting a legitimate buyer back to the same order without creating another payment.</p>
    </section>
    <section id="close-the-loop" aria-labelledby="close-the-loop-title">
      <h2 id="close-the-loop-title">Resolve the activity before calling the fix complete</h2>
      <p>When suspicious activity is identified, follow the provider’s incident process to limit further affected requests and investigate the ones already submitted. A website change can stop a new request without resolving entries that have already entered processing.</p>
      <p>Keep customer communication factual. An unexpected verification entry is something to investigate, not proof that every account was compromised or that a normal purchase was made. If the account holder did not initiate it, direct them to their bank through a known contact route while your team investigates its own records.</p>
      <p>Confirm the provider’s handling of affected requests, returns and any supported corrections. Do not improvise offsetting payments. Continue monitoring after the immediate fix and check that ordinary customers can still complete the approved verification process.</p>
      <p>For a Trolleys merchant investigating unusual activity, give <Link href="/company/contact#account-support" prefetch={false}>account support</Link> the affected store, request references, times and observed change in volume. Identify the verification provider if it is separate from your payment connection so the right team can investigate. Keep the case open until the submitted entries have an explained outcome, even after new requests stop.</p>
      <p>The business does not need to become a fraud laboratory to take small entries seriously. It needs a recognizable customer journey, an owner for unusual activity and a support process that preserves the check it is trying to help customers complete.</p>
    </section>
  </BlogArticlePage>;
}
