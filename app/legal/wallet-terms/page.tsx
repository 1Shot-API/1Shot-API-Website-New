import { Footer } from "../../components/Footer";
import { LegalDocumentShell } from "../../components/LegalDocumentShell";
import { LEGAL_ROUTES, legalPageMetadata } from "../../lib/legal";

export const metadata = legalPageMetadata(LEGAL_ROUTES.walletTerms);

export default function WalletTermsPage() {
  return (
    <>
      <LegalDocumentShell heading={LEGAL_ROUTES.walletTerms.heading}>
        <div className="prose-legal text-slate-700 leading-relaxed space-y-5" />
      </LegalDocumentShell>
      <Footer />
    </>
  );
}
