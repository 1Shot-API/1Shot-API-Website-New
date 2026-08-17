import { Footer } from "../../components/Footer";
import { LegalDocumentShell } from "../../components/LegalDocumentShell";
import { LEGAL_ROUTES, legalPageMetadata } from "../../lib/legal";

export const metadata = legalPageMetadata(LEGAL_ROUTES.acceptableUsePolicy);

export default function AcceptableUsePolicyPage() {
  return (
    <>
      <LegalDocumentShell
        heading={LEGAL_ROUTES.acceptableUsePolicy.heading}
        effectiveDate="August 7, 2026"
      >
        <div className="prose-legal text-slate-700 leading-relaxed space-y-5">
          <p>
            This Acceptable Use Policy applies to 1Shot-hosted public
            infrastructure, registered Developer Services, Wallet Services, and
            each integration or agent using them.
          </p>

          <p>You may not use, facilitate, or allow use of a 1Shot service to:</p>

          <ol className="list-decimal pl-6 space-y-3">
            <li>
              violate law, court order, sanctions, or export restrictions;
            </li>
            <li>
              launder money, finance terrorism, evade lawful controls, or
              knowingly transact in proceeds of crime;
            </li>
            <li>
              defraud, deceive, impersonate, phish, steal credentials, or
              misrepresent a transaction, agent, asset, merchant, or service;
            </li>
            <li>
              transact in illegal goods or services or facilitate unlawful
              gambling, exploitation, trafficking, malware, ransomware, or
              prohibited weapons activity;
            </li>
            <li>
              infringe intellectual-property, privacy, publicity, or other
              rights;
            </li>
            <li>
              compromise, probe, overload, disrupt, or gain unauthorized access
              to a service, wallet, account, key, API, smart contract, network,
              or third-party system;
            </li>
            <li>
              bypass rate, spending, geographic, security, permission,
              authentication, or usage controls;
            </li>
            <li>
              scrape or harvest information except through an authorized
              interface and within applicable limits;
            </li>
            <li>
              distribute malicious code or create a deceptive wallet,
              transaction, consent, credential, or payment interface;
            </li>
            <li>
              configure an agent or delegated permission deceptively, conceal
              material automated activity, exceed displayed authority, or
              obstruct revocation;
            </li>
            <li>
              use another person&apos;s credentials or signing authority without
              valid authorization;
            </li>
            <li>
              submit unnecessary highly sensitive information or place private
              keys, recovery secrets, or authorization tokens in support
              channels or public fields; or
            </li>
            <li>
              create material legal, security, operational, reputational, or
              third-party service risk that 1Shot reasonably cannot mitigate.
            </li>
          </ol>

          <p>
            1Shot may investigate, rate-limit, restrict, suspend, or terminate
            affected hosted access; preserve evidence; and cooperate with lawful
            authorities. Enforcement will be proportionate where practical and
            does not mean 1Shot can reverse or erase a public blockchain
            transaction.
          </p>

          <p>
            1Shot may update this Policy with notice appropriate to the change.
          </p>
        </div>
      </LegalDocumentShell>
      <Footer />
    </>
  );
}
