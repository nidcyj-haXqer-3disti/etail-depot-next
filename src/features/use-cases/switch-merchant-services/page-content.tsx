import { PaymentPortalLink } from "@/shared/ui/merchant-portal-link";
import { CommercialPage } from "@/shared/ui/commercial-page";
import { switchMerchantServicesContent as page } from "./content";
import Link from "next/link";
import { AttentionHero, AttentionArt } from "@/shared/ui/attention-hero";

export default function Page() {
  return <CommercialPage path="/use-cases/switch-merchant-services" page={page} hero={<AttentionHero id="provider-review-title" label={page.label}
      title={<>Switch payment providers.{" "}<em>With a clear plan.</em></>}
      intro={page.intro}
      actions={<><PaymentPortalLink /><Link href="#service-section-1">How switching works</Link></>}
      note={page.note}
      artwork={<AttentionArt kind="provider" />}
    />} />;
}
