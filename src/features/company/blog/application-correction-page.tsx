import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { applicationCorrectionArticle } from "./application-correction-content";

export function ApplicationCorrectionPage() {
  return <BlogArticlePage article={applicationCorrectionArticle}>
    <p>Suppose finance enters annual sales in a field asking for monthly volume. The owner notices after submission and tells the salesperson the right figure. The application itself still shows the old one.</p>
    <p>That is a small administrative mistake with a potentially large consequence: the account may be reviewed against a business profile nobody intended to submit.</p>
    <p>The distinction that matters is whether the original answer was wrong or the business later changed. An annual figure entered as monthly volume is an error. A revised launch forecast may reflect a new plan. The account team needs that explanation alongside the correct figure, sent promptly through the designated application process.</p>
    <p>For Trolleys, open the <Link href="/resources/merchant-account-setup#application-submitted" prefetch={false}>Application PDF in Merchant Dashboard</Link> to identify the submitted record. Explain the incorrect answer, its replacement and why it changed through the designated application process. Keep the dated correction with confirmation that it has been received and incorporated. If the application cannot be edited directly, ask how the amendment is recorded and whether anything must be resubmitted or accepted again. Do not start a replacement application merely to make the error disappear unless the provider directs that process.</p>
    <p>Several contributors make this harder. Operations may describe today’s delivery window while a consultant copies last quarter’s website. The founder may use a forecast that finance has already revised. Pick one current set of business facts, name the people responsible for checking them and have an authorized person approve the final submission.</p>
    <p>A simple version record can identify what changed, when and who checked it. It does not need to duplicate every sensitive document. Keep the original source files intact; use the approved secure channel for corrected identity, ownership or bank evidence. If the underlying bank or government record is wrong, follow that issuer’s correction process rather than editing the document yourself.</p>
    <p>Trolleys requires complete, accurate and current information during application and continuing review. Where a correction changes the actual seller, ownership, activity, delivery period or expected processing profile, ask whether the account decision or setup needs further review. A corrected form does not automatically authorize the revised activity.</p>
    <p>The same discipline matters when the mistake comes to light after approval. Correcting it may be uncomfortable, but letting checkout proceed against facts known to be wrong makes the problem harder to resolve later.</p>
    <p>The correction is useful when it reaches the record used for the account decision. Until then, the business has two versions of itself: the one the owner described in a conversation and the one the reviewer can actually see.</p>
  </BlogArticlePage>;
}
