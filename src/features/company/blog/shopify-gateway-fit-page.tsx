import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyGatewayFitArticle } from "./shopify-gateway-fit-content";

export function ShopifyGatewayFitPage() {
  return <BlogArticlePage article={shopifyGatewayFitArticle}>
    <p>A merchant finds a payment provider in Shopify’s directory, receives a proposal and gives the web team a launch date. Then the person opening Payments cannot find the expected option.</p>
    <p>The directory did something useful: it identified a possible connection. The business treated that possibility as a completed compatibility decision. Before committing to a switch, the owner needs to close the distance between the provider’s name and the arrangement this particular store can use.</p>

    <section id="name-the-connection" aria-labelledby="name-the-connection-title">
      <h2 id="name-the-connection-title">Start with the connection the store would actually use</h2>
      <p>For Trolleys, an Etail Depot service, the documented Shopify connection uses Cybersource. The merchant service name, the Shopify payment app and the gateway account have distinct roles. Searching for the commercial service name alone can leave a merchant looking for the wrong entry.</p>
      <p>Our <Link href="/resources/shopify-gateway-integration#before-you-start" prefetch={false}>Shopify connection guide</Link> starts after Trolleys confirms that the store’s Cybersource account is ready for live payments with Shopify. Merchant approval alone does not confirm that readiness. Cybersource CAS is the separate testing app; test credentials cannot be substituted into the live app.</p>
      <p>The store owner can use the welcome details to match the Shopify store and DBA with its processing MID, Cybersource Organization ID and User ID. For separately approved stores, keep each pairing distinct when connecting its account. A login that opens successfully can still belong to the wrong store or environment. Resolve a missing or unfamiliar pairing with the implementation team before completing the connection.</p>
    </section>

    <section id="missing-provider" aria-labelledby="missing-provider-title">
      <h2 id="missing-provider-title">A missing option needs an explanation</h2>
      <p>Shopify says only the store owner can add or change a payment provider. A staff member’s access to products or orders therefore does not settle who can complete this part of the project. Involve the owner early enough that account access does not become a launch day surprise.</p>
      <p>Availability also depends on the store. Shopify’s provider settings vary with the existing payment configuration, and its public listing does not guarantee access in every admin. The store’s country or region and current payment configuration affect which options appear. Check the appropriate place in Payments and the store’s actual eligibility rather than treating absence from one selector as a definitive answer.</p>
      <p>Give <Link href="/company/contact#integration" prefetch={false}>integration support</Link> the store domain, intended provider and the point where the documented path differs from the screen. Keep passwords out of that exchange. Changing the business address to make an option appear would create a different problem; the connection needs to fit the real business.</p>
      <p>On a trading store, discovery should happen before anyone removes a working arrangement. Agree the switch and preserve the access needed to manage earlier orders. Finding a new provider does not finish the old provider’s refund and reporting work.</p>
    </section>

    <section id="customer-journey" aria-labelledby="customer-journey-title">
      <h2 id="customer-journey-title">Confirm what the customer will experience</h2>
      <p>Shopify distinguishes direct providers, through which customers finish the purchase on the store, from external providers, whose payment checkout is hosted elsewhere. Being listed as a Shopify provider does not by itself answer which experience a proposal delivers.</p>
      <p>Ask to see the chosen Cybersource app’s supported purchase journey for the intended store. A demonstration of a payment link or a custom website integration answers a different question. Confirm how card entry, any required authentication and the return to the order work. A recognizable store design does not establish that every payment step remains on one screen.</p>
      <p>Follow the result too. A customer can finish a payment and lose the browser connection before seeing confirmation. The team still needs to find the payment behind the Shopify order before inviting another attempt. The <Link href="/resources/shopify-gateway-integration#verify-integration" prefetch={false}>Shopify verification steps</Link> show how to match the order’s payment ID to its gateway record during an agreed live check.</p>
    </section>

    <section id="compatibility-decision" aria-labelledby="compatibility-decision-title">
      <h2 id="compatibility-decision-title">Make compatibility part of the buying decision</h2>
      <p>Before comparing the final costs, confirm the methods, currencies and order operations the proposed account and connection actually support. Bring essential apps and any subscription model into that discussion. A feature in a gateway’s wider product range is not confirmation for this Shopify arrangement.</p>
      <p>The useful outcome is a named connection, a matching approved account, an owner who can complete the setup and an agreed way to validate the purchase. That gives the merchant something concrete to buy and the web team something concrete to deliver. The directory entry was the beginning of that decision.</p>
    </section>
  </BlogArticlePage>;
}
