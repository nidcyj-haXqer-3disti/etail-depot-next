import { wooFinalCalculationArticle } from "./woo-final-calculation-content";
import { wooMaintenanceAccessArticle } from "./woo-maintenance-access-content";
import { wooIncidentEvidenceArticle } from "./woo-incident-evidence-content";
import { wooTestOrderCampaignsArticle } from "./woo-test-order-campaigns-content";
import { wooCustomPaymentReleaseArticle } from "./woo-custom-payment-release-content";
import { wooPaymentAgencyHandoverArticle } from "./woo-payment-agency-handover-content";

export const wooReleaseArticles = [
  wooFinalCalculationArticle,
  wooMaintenanceAccessArticle,
  wooIncidentEvidenceArticle,
  wooTestOrderCampaignsArticle,
  wooCustomPaymentReleaseArticle,
  wooPaymentAgencyHandoverArticle,
] as const;
