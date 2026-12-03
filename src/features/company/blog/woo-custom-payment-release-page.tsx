import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooCustomPaymentReleaseArticle } from "./woo-custom-payment-release-content";

export function WooCustomPaymentReleasePage() {
  return <BlogArticlePage article={wooCustomPaymentReleaseArticle}>
    <p>A merchant approves a rebuilt WooCommerce checkout after watching the developer complete a purchase. Once the change reaches the store, some shoppers see an empty payment area. The server has the new extension, but their browsers receive an older payment script.</p>
    <p>That hypothetical mismatch explains why accepting a custom checkout involves the package customers actually receive. A working demonstration on the developer’s machine establishes something useful. The merchant still needs evidence that the same supported parts will meet in the live purchase.</p>

    <section id="complete-package" aria-labelledby="complete-package-title">
      <h2 id="complete-package-title">The delivered extension includes its browser files</h2>
      <p>Custom payment work can contain source files that developers edit and built files that the store runs. Rebuilding converts the former into the latter. Ask which package is the finished deliverable and how the team identifies the exact build that passed acceptance.</p>
      <p>WooCommerce’s deployment guidance explains that many WordPress hosting environments do not provide the tools needed to build an extension. Built files may therefore be included in the delivered package or produced by a separate build process. Uploading source files alone is not evidence that the host can finish the job.</p>
      <p>The browser code may also depend on scripts supplied by WordPress or WooCommerce. Those dependencies tell the store what must be available when the custom component runs. WooCommerce documents generated asset information that maps these dependencies, alongside registration of the scripts themselves.</p>
      <p>After changing the build process, have the extension’s maintainer confirm that the delivered scripts and their dependency information agree. The merchant does not need a list of JavaScript packages to approve. The useful answer is that the payment component loads from the proposed package in the intended store environment, with an identified owner if it does not.</p>
    </section>

    <section id="one-working-connection" aria-labelledby="one-working-connection-title">
      <h2 id="one-working-connection-title">The visible method must reach its processing code</h2>
      <p>WooCommerce distinguishes a Checkout block’s payment integration from the gateway code that processes the payment. The browser component, its server registration and the processing method need to agree. A payment label appearing in the editor demonstrates only part of that relationship.</p>
      <p>When different teams maintain the checkout and gateway extension, name the releases that work together. If one side changes the information it sends or expects, ask whether the other side still understands it. Agree the supported transition before scheduling separate updates.</p>
      <p>The opening example needs evidence about files actually served to affected shoppers. Have the team identify the old script, where it came from and the supported correction. Clearing one cache is an incomplete explanation if the next deployment can recreate the same mixture. The release process should account for how the host and delivery services make the new files available.</p>
      <p>For an unmodified supplier plugin, these implementation details belong to its maintainer. Do not commission an extra bridge or edit vendor files merely because the checkout uses blocks. For a Trolleys connection, start with the exact Visa Acceptance Solutions plugin and approved setup in our <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce guide</Link>.</p>
    </section>

    <section id="accept-the-delivery" aria-labelledby="accept-the-delivery-title">
      <h2 id="accept-the-delivery-title">Accept a purchase from the proposed package</h2>
      <p>Install the proposed deliverable in an isolated test environment with the intended theme, extensions and checkout type. Keep the environment differences visible. A demonstration using a development server can leave the packaged browser files untested.</p>
      <p>Use a purchase that matters to the business. For a store selling replacement filters, change the delivery option before paying and confirm the final amount. Follow the resulting order into the intended test gateway account, preserving its reference and distinguishing authorization from capture. Include the enabled customer paths the change could affect.</p>
      <p>Also observe what happens when the supported test flow cannot complete. A readable recovery message and an identifiable original attempt matter as much as the restored card fields. If payment was submitted but its result is unknown, staff need to investigate that operation before asking the shopper to pay again.</p>
      <p>Keep this acceptance result attached to the delivered package and its configuration. If another build or software combination is substituted afterward, establish what changed and which evidence needs repeating. A familiar version label cannot explain an unreviewed file replacement.</p>
    </section>

    <section id="next-change" aria-labelledby="next-change-title">
      <h2 id="next-change-title">Leave the next release understandable</h2>
      <p>Agree who releases the connected parts, who verifies the customer path after deployment and who can pause it if the observed result differs. Any production payment check needs the separately approved account procedure. Staging success does not establish live account readiness.</p>
      <p>Preserve a supported recovery route for the software and any affected data. Returning to an earlier package cannot reverse a payment already accepted, so keep interrupted purchases assigned while the technical change is repaired.</p>
      <p>The rebuilt checkout is ready when the team can identify what passed, deliver that working combination and explain the customer’s resulting order. That evidence turns a development milestone into a store the merchant can operate.</p>
    </section>
  </BlogArticlePage>;
}
