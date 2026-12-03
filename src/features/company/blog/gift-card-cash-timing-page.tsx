import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { giftCardCashTimingArticle } from "./gift-card-cash-timing-content";

export function GiftCardCashTimingPage() {
  return <BlogArticlePage article={giftCardCashTimingArticle}>
    <p>The gift card campaign works. Customers buy presents, the business receives payments and December looks stronger. In January, recipients start placing orders. The warehouse gets busier, but the new deposits do not rise by the full value of those orders.</p>
    <p>Nothing has necessarily gone wrong. Part of January’s work was paid for in December. Trouble starts when December’s cash has already been spent as though no later purchase came with it.</p>
    <p>For a merchant selling gift cards for its own store, the commercial question is simple: will the earlier receipts still support the goods, labor and delivery the business owes when those cards are used?</p>

    <section id="cash-and-value" aria-labelledby="cash-and-value-title">
      <h2 id="cash-and-value-title">Value issued is not cash collected</h2>
      <p>A gift card with $100 of spending value does not always represent $100 newly received. The buyer might have paid $90 during a promotion. The business might have issued the card without payment as a gesture to a customer. A card issued as a remedy for an earlier purchase has a different history again.</p>
      <p>Those distinctions disappear if the owner uses the total value issued as a proxy for deposits. In the discounted sale, the business collects $90 before processing costs while promising $100 of purchasing value. In a promotional issue without payment, it has created that purchasing value without collecting new money.</p>
      <p>Shopify’s documentation separates the amount paid when a gift card is sold from the later redemption of that card. It also distinguishes gift cards issued administratively without receiving a payment. Its reports illustrate why the store needs both the payment history and the remaining value, rather than one reassuring total.</p>
      <p>Keep that distinction when a customer spends more than the gift card covers. A $130 order paid with $100 of gift card value and $30 by card brings only the $30 card contribution into the new payment flow. The earlier gift card purchase should not be counted as another receipt on the redemption date.</p>
      <p>The accounting treatment of the sale, outstanding balance and redemption belongs with the business’s accounting policy. A cash plan is answering a narrower question: which money actually arrived, when did it arrive and what future work still depends on it?</p>
    </section>

    <section id="redemption-season" aria-labelledby="redemption-season-title">
      <h2 id="redemption-season-title">The next season inherits the promise</h2>
      <p>Imagine a store sells $20,000 of gift card value for $18,000 in a promotion. Those are hypothetical figures, not a suggested discount. The amount ultimately available is lower after applicable processing costs and any other deductions. If customers later redeem $12,000 of that value, the business must fulfill those purchases without collecting that $12,000 again.</p>
      <p>The cost of fulfillment is not necessarily $12,000. Product margin, stock already on hand, labor and shipping all matter. But the cost is not zero either. That is the part a campaign can hide when the sales team celebrates value issued and the operations team only sees orders arriving later.</p>
      <p>A useful forecast carries the expected redemption workload into the period when the business will incur the cost. It can compare a quieter redemption period with a concentrated one, without pretending to know the exact date every customer will buy. The purpose is to see whether the business can honor its offer under a plausible busy period.</p>
      <p>Returns require the same care. Restoring value to a gift card and sending money back to a payment card have different cash consequences. Use the platform’s actual refund result and the original payment contributions. Do not assume a restored balance creates a new deposit, or that a refund request has already moved money.</p>
      <p>For a Trolleys merchant using a store platform’s gift card feature, the platform’s gift card history and the merchant account’s payment records serve different purposes. A gateway record cannot explain a promotional issue that never involved a payment. This does not imply that Trolleys supplies or approves every gift card program; the store’s supported features and applicable terms still matter.</p>
      <p>The article on <Link href="/company/blog/store-credit-and-card-order-payments" prefetch={false}>credit and card contributions to one order</Link> covers what happens at checkout. The wider business decision comes earlier. Set the promotion with the later customer in mind, and preserve enough <Link href="/company/blog/calculate-working-capital" prefetch={false}>working capital</Link> to make that customer’s purchase worth coming back for.</p>
    </section>
  </BlogArticlePage>;
}
