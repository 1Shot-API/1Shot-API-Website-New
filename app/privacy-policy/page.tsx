import { Footer } from "../components/Footer";
import { LegalDocumentShell } from "../components/LegalDocumentShell";
import { LEGAL_ROUTES, legalPageMetadata } from "../lib/legal";

const linkClassName = "text-[#239aaa] hover:underline";

export const metadata = legalPageMetadata(LEGAL_ROUTES.privacyPolicy);

export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalDocumentShell
        heading={LEGAL_ROUTES.privacyPolicy.heading}
        effectiveDate="August 7, 2026"
      >
        <div className="prose-legal text-slate-700 leading-relaxed space-y-5">
          <p>
            This Privacy Policy explains how 1Shot API, Inc. (
            <strong>&ldquo;1Shot,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;</strong> or{" "}
            <strong>&ldquo;our&rdquo;</strong>) handles personal information
            across one ecosystem: websites, including any 1ShotPay-branded
            pages still operated during product wind-down; hosted public
            infrastructure; registered Developer Services; and 1Shot wallet
            interfaces and relayer-assisted transactions (collectively, the{" "}
            <strong>&ldquo;Services&rdquo;</strong>).
          </p>
          <p>
            The architecture and data relationship differ by service. The
            non-custodial 1Shot wallet interface is designed so that neither
            1Shot nor a cloud service acting for 1Shot can generate, possess,
            reconstruct, decrypt, or independently use that wallet&apos;s private
            signing key. Certain Developer Services separately use managed or
            server-side key-management and signing systems under a developer
            customer&apos;s authenticated instructions.
          </p>

          <Section title="1. Information We Handle" />

          <Subsection title="1.1 Developer accounts and billing" />
          <p>
            For registered Developer Services, we may collect a name,
            organization, email address, account and authentication information,
            team roles, plan and checkout records, subscription and payment
            status, and support communications. A payment processor may collect
            payment credentials directly; 1Shot ordinarily receives a payment
            token, status, and limited billing records.
          </p>

          <Subsection title="1.2 Developer instructions and configurations" />
          <p>
            We process data submitted through Developer Services, such as
            API-key identifiers, contract addresses and ABIs, workflows,
            webhooks, labels, instructions, transaction parameters, outputs,
            managed-wallet or key-management references, signing requests and
            results, access policies, and end-user data a customer directs us to
            process.
          </p>

          <Subsection title="1.3 Wallet, passkey, and encrypted records" />
          <p>
            The Wallet Services may process a passkey credential identifier and
            public key; public wallet addresses and keys; wallet settings;
            delegation identifiers, scopes, limits, counterparties, and
            revocation status; credential issuer or verifier origins; and
            encrypted credential or delegation records.
          </p>
          <p>
            We do not receive a device biometric template or the passkey&apos;s
            private key. Supported credential and delegation records may be
            encrypted on the user&apos;s device and stored as ciphertext in the
            relayer. 1Shot cannot decrypt those records. We may process
            non-content metadata needed to authenticate, store, retrieve, or
            delete them.
          </p>

          <Subsection title="1.4 Transactions and product events" />
          <p>
            We process public wallet and contract addresses, chain identifiers,
            transaction hashes and status, method identifiers, duration,
            destination, error codes, and related fee or quote information.
            Wallet product events may also identify the embedding host domain and
            a credential issuer or verifier origin.
          </p>
          <p>
            Wallet addresses, transaction hashes, host domains, and combined
            event fields are pseudonymous and may be linked to public blockchain
            activity. We do not describe them as anonymous merely because they
            are not attached to a name.
          </p>

          <Subsection title="1.5 Technical and infrastructure data" />
          <p>
            1Shot and infrastructure providers may process IP address, request
            time, browser or client type, operating system, requested page or
            endpoint, response code, performance information, request or session
            identifiers, security signals, and approximate region inferred from
            IP address. Cloudflare processes requests as 1Shot&apos;s CDN and
            security provider. Google Cloud hosts infrastructure and required
            audit logs.
          </p>
          <p>
            Infrastructure providers retain logs according to the applicable
            service configuration, provider terms, security requirements, and
            legal obligations. 1Shot does not intentionally maintain a separate
            long-term Cloudflare HTTP request-log export. Provider defaults and
            required audit-log periods may change.
          </p>

          <Subsection title="1.6 Public blockchain and third-party information" />
          <p>
            We read public blockchain information such as addresses, balances,
            token transfers, transaction hashes, receipts, contract events, and
            network status. We may receive or transmit information through RPC or
            indexing services, embedding hosts, passkey providers, credential
            issuers or verifiers, and services selected by the user.
          </p>

          <Subsection title="1.7 Cookies and device storage" />
          <p>
            Websites and Developer Services may use essential cookies or similar
            technologies for authentication, security, and preferences. 1Shot
            does not currently use the Services for cross-context behavioral
            advertising. Nonessential cookies will not be added without any
            legally required consent mechanism.
          </p>
          <p>
            Wallet interfaces may use browser local storage or IndexedDB for
            wallet state, preferences, credentials, delegations, and activity.
            Device-stored information remains until the user or browser clears it
            and is not centrally controlled by 1Shot. Because no uniform browser
            signal is an accepted legal opt-out mechanism for all processing,
            the Services do not presently respond to browser &ldquo;Do Not
            Track&rdquo; signals; legally required preference signals will be
            honored where applicable.
          </p>

          <Section title="2. How We Use Information" />
          <p>
            We use information to provide and authenticate the Services; operate
            accounts, APIs, workflows, wallets, credentials, relayers, quotes,
            and transactions; store and retrieve client-encrypted records;
            provide support; calculate and reconcile fees; secure services and
            prevent abuse; enforce permissions and ecosystem terms; improve
            performance and user experience; communicate about services and legal
            changes; comply with law; and establish or defend claims.
          </p>
          <p>
            We do not sell personal information, share it for cross-context
            behavioral advertising, or use client-encrypted content because we
            cannot decrypt it.
          </p>

          <Section title="3. Our Privacy Roles" />
          <p>
            1Shot generally determines the purposes of processing for its
            websites, direct wallet relationship, developer account
            administration, billing, security, analytics, and legal compliance.
          </p>
          <p>
            When a business customer directs 1Shot to process personal data
            through the Developer Services, that customer may act as controller
            or business and 1Shot as processor or service provider. 1Shot will
            provide a DPA where required.
          </p>
          <p>
            An embedding host independently determines its own collection and
            use. Its terms and privacy notice govern that separate processing.
            Public blockchains and some third-party services may independently
            determine their processing.
          </p>

          <Section title="4. Legal Bases Outside the United States" />
          <p>
            Where required, we rely on performance of a contract; legitimate
            interests in operating, securing, supporting, and improving the
            Services; legal obligations; and consent for processing that requires
            it. Consent may be withdrawn without affecting prior lawful
            processing.
          </p>

          <Section title="5. How We Disclose Information" />
          <p>
            We disclose information to infrastructure and service providers that
            support hosting, CDN and security, databases, logging,
            communications, support, and payment processing. Current core
            infrastructure includes Google Cloud and Cloudflare.
          </p>
          <p>
            We disclose information to embedding hosts when necessary to operate
            the embedded experience; to public blockchains and RPC or index
            services to read state and submit transactions; and to
            key-management providers, issuers, verifiers, integrations, or other
            services used for the applicable service or selected interaction.
            Those parties may independently apply their own terms and privacy
            practices.
          </p>
          <p>
            We may disclose information to comply with valid legal process;
            protect users, rights, assets, and service security; investigate
            fraud or abuse; or complete a merger, financing, acquisition,
            reorganization, or sale subject to appropriate protections.
          </p>

          <Section title="6. Public Blockchain Records" />
          <p>
            Public blockchains are designed to preserve records. 1Shot cannot
            alter or erase an address, transaction, smart-contract event, or
            other record written to a public blockchain. A privacy request
            applies to eligible information in systems 1Shot controls, not the
            underlying blockchain or independent copies held by others.
          </p>

          <Section title="7. Retention" />
          <p>
            We retain personal information only for as long as reasonably
            necessary to provide and secure the Services, maintain accounts and
            configurations, complete transactions and support requests, comply
            with legal, tax, accounting, and reporting obligations, enforce
            agreements, and establish or defend legal claims. The period depends
            on the type of information, the service and relationship, the
            sensitivity of the information, operational and security needs, and
            applicable law.
          </p>
          <p>
            1Shot-controlled records are deleted, deidentified, or made
            inaccessible when they are no longer reasonably needed for these
            purposes, subject to legal exceptions and the time required for
            ordinary system and backup deletion processes. Contract-acceptance,
            billing, tax, security, dispute, and privacy-request records may be
            kept longer than ordinary product analytics because they support
            compliance and legal claims. Google Cloud, Cloudflare, and other
            infrastructure providers retain logs according to the configured
            service, provider requirements, security needs, and legal
            obligations. Backup copies expire through ordinary rotation, so
            deletion from backups may not be immediate.
          </p>
          <p>
            Public blockchain records are outside 1Shot&apos;s deletion control.
            Device-stored wallet information remains until cleared by the user
            or browser.
          </p>

          <Section title="8. Security" />
          <p>
            Relayer information is stored in a MySQL database with access
            limited to authorized personnel. We use administrative, technical,
            and organizational safeguards appropriate to the information,
            including access controls and encryption in transit. Client-encrypted
            records are encrypted before upload and are not decryptable by 1Shot.
          </p>
          <p>
            No method is perfectly secure. Users must protect devices, browser
            profiles, passkeys, exports, and sessions and must not send a
            private key or recovery secret to support.
          </p>

          <Section title="9. Rights and Requests" />
          <p>
            Depending on where a person lives, they may request access,
            correction, deletion, portability, restriction, objection, appeal,
            or withdrawal of consent and may complain to a regulator. 1Shot does
            not sell personal information or use it for targeted advertising.
          </p>
          <p>
            Requests may be sent to{" "}
            <a href="mailto:info@1shotapi.com" className={linkClassName}>
              info@1shotapi.com
            </a>
            . We may verify control of the relevant account, wallet, passkey, or
            email without requesting unnecessary identity documents. Never send a
            private key or secret.
          </p>
          <p>
            We may deny or limit a request where permitted, including where we
            cannot verify it, the information is exempt, retention is legally
            required, or fulfillment would affect others&apos; rights. We cannot
            delete public blockchain records or information controlled solely by
            an embedding host.
          </p>

          <Section title="10. International Transfers" />
          <p>
            1Shot operates from the United States and providers may process
            information in other countries. Where required, we use approved
            transfer mechanisms such as standard contractual clauses and
            supplementary safeguards.
          </p>

          <Section title="11. Children" />
          <p>
            The Services are not intended for anyone under 18. Wallet users must
            also have reached the age of majority and have legal capacity where
            they live. If we learn that a child provided personal information,
            we will investigate and take appropriate deletion or restriction
            steps, recognizing that 1Shot cannot remove public blockchain
            records.
          </p>

          <Section title="12. Changes" />
          <p>
            We will post an updated policy and effective date and provide
            additional notice of material changes where appropriate. The Privacy
            Policy is a notice; continued use does not replace fresh consent
            where consent is legally required for a changed processing activity.
          </p>

          <Section title="13. Contact" />
          <address className="not-italic text-slate-700 space-y-1">
            <div>1Shot API, Inc.</div>
            <div>2108 N St #4922</div>
            <div>Sacramento, CA 95816</div>
            <div>United States</div>
            <div className="mt-2">
              <a href="mailto:info@1shotapi.com" className={linkClassName}>
                info@1shotapi.com
              </a>
            </div>
          </address>
        </div>
      </LegalDocumentShell>
      <Footer />
    </>
  );
}

function Section({ title }: { title: string }) {
  return (
    <h2 className="text-2xl font-semibold text-slate-900 font-headline mt-12 mb-2 scroll-mt-24">
      {title}
    </h2>
  );
}

function Subsection({ title }: { title: string }) {
  return (
    <h3 className="text-lg font-semibold text-slate-900 font-headline mt-6 mb-1">
      {title}
    </h3>
  );
}
