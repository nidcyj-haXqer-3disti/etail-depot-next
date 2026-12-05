import { BrandImage } from "../brand/brand-image";
import "../brand/brand-images-etail.css";
import Link from "next/link";
import { PaymentPortalLink } from "../ui/merchant-portal-link";
import { FooterNavigation } from "./footer-navigation";
import { legalIdentity } from "@/shared/site/legal-identity";


export function PublicFooter() {
  return <footer className="site-footer public-footer">
    <div className="page-container public-footer-main">
      <FooterNavigation />
      <div className="public-footer-bottom">
        <div className="public-footer-identity">
          <Link prefetch={false} href="/" className="brand-link" aria-label="Etail Depot home">
            <BrandImage brand="etail" alt="Etail Depot" width={800} height={150} className="brand-logo" />
          </Link>
          <div className="public-footer-company">
            <p>© {new Date().getUTCFullYear()} <span className="public-footer-company-name">{legalIdentity.company}</span> All rights reserved.</p>
          </div>
        </div>
        <div className="public-footer-utilities">
          <PaymentPortalLink className="public-footer-sign-in" showArrow={false} />
          <nav className="public-footer-legal" aria-label="Footer legal">
            <Link prefetch={false} href="/company/privacy">Privacy</Link><Link prefetch={false} href="/company/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </div>
  </footer>;
}
