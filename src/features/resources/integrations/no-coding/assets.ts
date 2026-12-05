import type { StaticImageData } from "next/image";
import full0 from "./assets/sign-in.webp";
import preview1_640 from "./assets/previews/manage-links-640.webp";
import preview1_1040 from "./assets/previews/manage-links-1040.webp";
import full1 from "./assets/manage-links.webp";
import preview2_640 from "./assets/previews/branding-640.webp";
import preview2_1040 from "./assets/previews/branding-1040.webp";
import full2 from "./assets/branding.webp";
import preview3_640 from "./assets/previews/result-pages-640.webp";
import full3 from "./assets/result-pages.webp";
import full4 from "./assets/custom-field.webp";
import full5 from "./assets/item-details.webp";
import full6 from "./assets/expiration.webp";
import full7 from "./assets/customer-details.webp";
import preview8_640 from "./assets/previews/share-link-640.webp";
import preview8_1040 from "./assets/previews/share-link-1040.webp";
import full8 from "./assets/share-link.webp";
import full9 from "./assets/checkout-contact.webp";
import full10 from "./assets/checkout-payment.webp";
import full11 from "./assets/checkout-review.webp";
import full12 from "./assets/receipt.webp";
import preview13_640 from "./assets/previews/transaction-640.webp";
import preview13_1040 from "./assets/previews/transaction-1040.webp";
import full13 from "./assets/transaction.webp";

export type GuideScreen = { image: StaticImageData; variants: readonly StaticImageData[]; displayWidth: number };

export const screenshots = {
  signIn: { image: full0, variants: [full0], displayWidth: 300 },
  manageLinks: { image: full1, variants: [preview1_640, preview1_1040, full1], displayWidth: 820 },
  branding: { image: full2, variants: [preview2_640, preview2_1040, full2], displayWidth: 680 },
  resultPages: { image: full3, variants: [preview3_640, full3], displayWidth: 560 },
  customField: { image: full4, variants: [full4], displayWidth: 430 },
  itemDetails: { image: full5, variants: [full5], displayWidth: 340 },
  expiration: { image: full6, variants: [full6], displayWidth: 520 },
  customerDetails: { image: full7, variants: [full7], displayWidth: 320 },
  shareLink: { image: full8, variants: [preview8_640, preview8_1040, full8], displayWidth: 820 },
  checkoutContact: { image: full9, variants: [full9], displayWidth: 264 },
  checkoutPayment: { image: full10, variants: [full10], displayWidth: 280 },
  checkoutReview: { image: full11, variants: [full11], displayWidth: 280 },
  receipt: { image: full12, variants: [full12], displayWidth: 290 },
  transaction: { image: full13, variants: [preview13_640, preview13_1040, full13], displayWidth: 820 },
} satisfies Record<string, GuideScreen>;
