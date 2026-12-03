import { cybersourceCheckoutChoiceArticle } from "./cybersource-checkout-choice-content";
import { microformDeploymentAcceptanceArticle } from "./microform-deployment-acceptance-content";
import { microformReopeningCheckoutArticle } from "./microform-reopening-checkout-content";
import { signedPaymentRequestArticle } from "./signed-payment-request-content";
import { paymentWaitingCapacityArticle } from "./payment-waiting-capacity-content";
import { queuedPaymentCredentialArticle } from "./queued-payment-credential-content";

export const cybersourceConnectionArticles = [
  cybersourceCheckoutChoiceArticle,
  microformDeploymentAcceptanceArticle,
  microformReopeningCheckoutArticle,
  signedPaymentRequestArticle,
  paymentWaitingCapacityArticle,
  queuedPaymentCredentialArticle,
] as const;
