import { CommercialPage } from "@/shared/ui/commercial-page";
import { switchMerchantServicesContent as page } from "./content";
import Link from "next/link";
import { SalesContactLink } from "@/shared/ui/sales-booking/sales-booking-link";
import { AttentionHero, AttentionArt } from "@/shared/ui/attention-hero";

export default function Page() {
  return <CommercialPage path="/use-cases/switch-merchant-services" page={page} hero={<AttentionHero id="provider-review-title" label={page.label}
      title={<>Switch payment providers.{" "}<em>With a clear plan.</em></>}
      intro={page.intro}
      actions={<><SalesContactLink href={page.action.href}>{page.action.label}</SalesContactLink><Link href="#service-section-1">How switching works</Link></>}
      note={<>{page.note}<br /><Link href={page.secondaryAction.href} prefetch={false} style={{ textDecoration: "underline", textUnderlineOffset: "0.2em" }}>{page.secondaryAction.label}</Link>.</>}
      artwork={<AttentionArt kind="provider" />}
    />} />;
}
