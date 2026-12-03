import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { pickupOrderEconomicsArticle } from "./pickup-order-economics-content";

export function PickupOrderEconomicsPage() {
  return <BlogArticlePage article={pickupOrderEconomicsArticle}>
    <p>The delivery charge is more than the customer expected. A free pickup option appears beside it. For someone passing the store on the way home, that may settle the purchase. For someone an hour away, it may not be an alternative at all.</p>
    <p>Pickup is attractive when it solves a real problem for both sides. It can also move the cost into places that do not appear on the shipping line: staff time, stock transfers, storage and a customer’s journey.</p>
    <p>The absence of a carrier label does not make fulfillment free. It changes who does the work.</p>
    <section id="whose-saving" aria-labelledby="whose-saving-title">
      <h2 id="whose-saving-title">Work out who is saving what</h2>
      <p>Consider a hypothetical order that contributes $24 before delivery or pickup work. That amount is already after product cost and ordinary payment costs. For shipping, the customer pays $6, while the merchant pays $11 to the carrier and $2 for packing. The order then contributes $17: $24 plus $6, less $13.</p>
      <p>Suppose pickup has no customer fee and requires $3 of additional staff time and materials. It leaves $21. Under those assumptions, pickup improves contribution by $4. It does not save the merchant the whole $13 shipping cost, because the merchant also gives up the $6 delivery revenue and incurs the $3 pickup cost. The example excludes tax and overhead and assumes no other differences between the purchases.</p>
      <p>A required stock transfer can change the result. If that same pickup order needs another $5 of transport and handling, it leaves $16, slightly less than the shipping alternative. There may still be a good reason to offer it. The customer may prefer that collection point, or pickup may retain a purchase that would otherwise be lost. Those benefits need their own evidence.</p>
      <p>Use actual operating observations when estimating the work. Staff must find the items, set them aside, notify the customer and hand over the correct order. Uncollected orders can occupy space and require follow-up. A special trip between stores can cost more than a transfer that already fits a planned route.</p>
      <p>Customer time belongs in the decision too, even though it does not enter the merchant’s contribution calculation. The cheapest checkout option may require a long drive, parking or a second visit. Present it as a choice with a place and a readiness expectation, rather than assuming zero delivery charge means lowest total inconvenience.</p>
    </section>
    <section id="worth-the-trip" aria-labelledby="worth-the-trip-title">
      <h2 id="worth-the-trip-title">Give the customer a trip worth making</h2>
      <p>Show the collection address and realistic preparation time before payment. The presence of a store nearby does not prove that the whole order can be collected there. Check every item, and make any transfer delay part of the choice.</p>
      <p>Shopify’s pickup documentation illustrates that distinction. Its default pickup availability depends on the whole order being in stock at the pickup location. Supported store transfers can provide another route and use a different processing time. The configuration should reflect the arrangement staff will actually carry out.</p>
      <p>If the customer changes from shipping to pickup, refresh the complete order. Delivery charges, eligibility and applicable tax treatment may change. The web team should use the platform’s supported calculation and the merchant’s correct tax setup, not simply hide the shipping charge while retaining an old total.</p>
      <p>Keep the selected location through wallet payment and confirmation. A saved home address should not turn the order back into a delivery. Our <Link href="/company/blog/wallet-checkout-store-pickup" prefetch={false}>wallet and store pickup article</Link> follows that distinction into the final payment screen.</p>
      <p>Being paid and being ready are separate milestones. Shopify supports a ready for pickup notification after staff mark the order ready. Whatever platform the store uses, tell the customer whether to wait for that message before traveling. Do not make the purchase receipt look like an instruction to leave immediately unless the operation can honor it.</p>
      <p>After launch, judge pickup by completed handovers, preparation work, waiting and collection problems alongside sales. A high selection rate says the option was attractive at checkout. It does not say the order was ready when the customer arrived.</p>
      <p>Pickup is strongest when it is a useful local service with a clear handover. The saving helps sell it. A convenient, completed collection is what makes the customer choose it again.</p>
    </section>
  </BlogArticlePage>;
}
