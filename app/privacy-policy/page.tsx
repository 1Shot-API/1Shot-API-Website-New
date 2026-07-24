import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { TWITTER_CARD_BASE, absoluteUrl } from "../lib/site";

const PATH = "/privacy-policy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "Learn how 1Shot API collects, uses, and protects your personal information.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
  },
  twitter: { ...TWITTER_CARD_BASE, title: TITLE, description: DESCRIPTION },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-8 py-20">
          <header className="mb-12 border-b border-slate-200 pb-8">
            <div className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa] mb-3">
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 font-headline mb-4">
              1Shot API, Inc. Privacy Policy
            </h1>
            <p className="text-sm text-slate-500">
              Effective Date: December 17, 2025
            </p>
          </header>

          <div className="prose-legal text-slate-700 leading-relaxed space-y-5">
            <p>
              This Privacy Policy describes how 1Shot API, Inc. ("1Shot API",
              "we", "us", or "our") collects, uses, discloses, and retains
              personal information when you:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                visit our websites, including{" "}
                <a
                  href="https://www.1shotapi.com"
                  className="text-[#239aaa] hover:underline"
                >
                  https://www.1shotapi.com
                </a>{" "}
                and any 1ShotPay-branded sites we operate (the "Sites");
              </li>
              <li>
                use our developer dashboard, APIs, SDKs, webhooks, and related
                tools (the "1Shot API Service"); and/or
              </li>
              <li>
                use 1ShotPay, including paylinks, QR codes, payment request
                pages, Gift Cards, yield features, and related user experiences
                and APIs (the "1ShotPay Service").
              </li>
            </ul>
            <p>
              The 1Shot API Service and the 1ShotPay Service are together
              referred to as the "Services".
            </p>
            <p>
              This Privacy Policy is incorporated by reference into, and should
              be read together with, our Terms of Service for 1Shot API and any
              supplemental terms that apply to 1ShotPay (collectively, the
              "Terms"). If there is a conflict between this Privacy Policy and
              the Terms regarding privacy, this Privacy Policy controls.
              Capitalized terms not defined here have the meanings given in the
              Terms.
            </p>
            <p>
              1Shot API is a developer infrastructure company. We design the
              Services to process only the information reasonably necessary to
              operate a reliable onchain automation and payments platform. We do
              not sell personal information or share personal information with
              third parties for their independent marketing purposes.
            </p>
            <p>
              If you have questions, contact us at{" "}
              <a
                href="mailto:info@1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                info@1shotapi.com
              </a>
              .
            </p>

            <Section title="1. Overview" />
            <Subsection title="1.1 Audience and Scope" />
            <ul className="list-disc pl-6 space-y-2">
              <li>1Shot API is aimed at developers and businesses.</li>
              <li>
                1ShotPay is aimed at consumers and also may be used by
                merchants, creators, and other payees to request or receive
                payments.
              </li>
            </ul>
            <p>Personal information is collected and used mainly for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>creating and managing accounts;</li>
              <li>
                enabling payments, payment requests, Gift Cards, wallet
                features, and optional yield features;
              </li>
              <li>
                running, maintaining, and securing the Services and related
                infrastructure;
              </li>
              <li>preventing fraud and abuse; and</li>
              <li>
                complying with legal obligations (including sanctions, export
                controls, tax/accounting recordkeeping, and lawful requests).
              </li>
            </ul>

            <Subsection title="1.2 No Sale of Personal Information" />
            <p>
              We do not sell personal information. We also do not share personal
              information with third parties for their independent marketing
              purposes.
            </p>

            <Section title="2. Information We Collect" />
            <p>
              The information we collect depends on whether you are using 1Shot
              API (developer product), 1ShotPay (consumer product), or both.
            </p>

            <Subsection title="2.1 Account and Contact Information" />
            <p>
              When you create an account, request support, or contact us, you
              may provide:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>name (optional) and/or username or handle;</li>
              <li>email address;</li>
              <li>
                phone number (optional, if enabled for 1ShotPay account recovery
                or security);
              </li>
              <li>
                billing-related details (if you purchase a paid plan or pay
                fees); and
              </li>
              <li>
                any information you include in communications with us (support
                requests, feedback, emails, or chats).
              </li>
            </ul>
            <p>
              If password-based login is used, we store a hashed version of the
              password, not the plain text. When single sign-on is used, the
              identity provider may share basic profile information such as name
              and email.
            </p>
            <p>
              You should not submit sensitive categories of data (such as
              health, race, religion, or political opinions) through the
              Services.
            </p>

            <Subsection title="2.2 Identity, Verification, and Compliance Information (If Applicable)" />
            <p>
              We may collect limited information to comply with law, enforce our
              Terms, or mitigate fraud and abuse. Depending on the feature and
              jurisdiction, this may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>sanctions screening results and related compliance flags;</li>
              <li>
                fraud and risk signals (for example, device risk indicators);
                and
              </li>
              <li>information required to respond to legal requests.</li>
            </ul>
            <p className="bg-cyan-50/60 border-l-4 border-[#239aaa] p-4 rounded-r-lg text-slate-700">
              <strong>Important:</strong> 1Shot API does not necessarily conduct
              KYC for all users. Where identity verification is performed, it
              may be performed by third-party service providers under their own
              policies, and we may receive a confirmation or risk result rather
              than full documentation.
            </p>

            <Subsection title="2.3 Technical and Usage Information" />
            <p>
              To run and secure the Services, we log certain technical
              information when you use the Sites, dashboard, or APIs. This may
              include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>IP address, browser or client type, and timestamps;</li>
              <li>
                device identifiers and operating system information (where
                available);
              </li>
              <li>pages viewed and actions taken in the Sites or apps;</li>
              <li>
                which endpoints are called and with what result (for example,
                HTTP status codes);
              </li>
              <li>
                API key or token identifiers (for example, key IDs, not full
                secret values);
              </li>
              <li>
                error messages, crash reports, and performance metrics; and
              </li>
              <li>
                approximate location (such as country or region) inferred from
                IP address.
              </li>
            </ul>
            <p>
              Approximate location may be used for security, abuse detection,
              and compliance with sanctions/geofencing rules, not for precise
              location tracking.
            </p>

            <Subsection title="2.4 Onchain, Payments, and Wallet Data" />
            <p>
              As an onchain automation and payments platform, the Services
              process blockchain-related data, which may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                public wallet addresses and smart contract addresses used with
                the Services;
              </li>
              <li>network/chain identifiers and related configuration;</li>
              <li>
                token/asset identifiers (for example, USDC and other supported
                Digital Assets);
              </li>
              <li>
                transaction hashes, receipts, logs, and confirmation status;
              </li>
              <li>
                payment request details (for example, Paylinks/QR codes and
                encoded parameters such as destination address, chain, asset,
                and amount);
              </li>
              <li>
                metadata you provide (for example, labels, notes, memos, or
                descriptions); and
              </li>
              <li>webhook payloads and event notifications.</li>
            </ul>
            <p>
              Much of this information is publicly available onchain. We may
              index, display, or reference it for user experience, monitoring,
              safety, support, and compliance purposes. We cannot alter or
              delete public blockchain records.
            </p>

            <Subsection title="2.5 1Shot-Managed Wallets, Smart Accounts, and Signing Material" />
            <p>
              Some Services may involve the creation and operation of smart
              accounts or other wallets that are orchestrated or managed through
              our infrastructure. To sign and broadcast transactions from those
              accounts, the system may generate and store private keys or
              equivalent signing material.
            </p>
            <p>
              Such signing material is used only to provide and secure the
              Services, including executing transactions that you or your
              integrations initiate. It is treated as highly sensitive and
              protected with appropriate technical and organizational measures.
              Access is limited to systems and personnel that need it to operate
              or secure the Services.
            </p>
            <p className="bg-rose-50/60 border-l-4 border-rose-400 p-4 rounded-r-lg text-slate-700">
              You should <strong>not</strong> send private keys, seed phrases,
              or recovery phrases for your own self-custodial wallets to 1Shot
              API, and such information should never be pasted into tickets,
              chats, emails, or forms.
            </p>

            <Subsection title="2.6 Passkeys and Authentication Data (Including for 1ShotPay)" />
            <p>
              1ShotPay may support creating and accessing wallets using passkeys
              (a passwordless authentication method that uses device-based
              security like Face ID, fingerprint, or PIN). Passkeys generally
              rely on cryptographic keys designed not to leave your device and
              may be synced via your operating system or cloud keychain
              provider.
            </p>
            <p>We may process:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                passkey credential identifiers and associated public keys;
              </li>
              <li>authentication events and security logs; and</li>
              <li>
                device and session information needed to operate passkey login.
              </li>
            </ul>
            <p>We do not receive or store your passkey's private key.</p>

            <Subsection title="2.7 Yield Feature Data (If You Opt In)" />
            <p>
              If you opt into yield features (for example, routing idle balances
              to Aave or similar protocols), we may process information needed
              to provide those features, such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>which yield option(s) you enable and related preferences;</li>
              <li>
                balances and transaction activity relevant to
                deposits/withdrawals;
              </li>
              <li>
                protocol interaction data (for example, onchain transactions
                interacting with DeFi smart contracts); and
              </li>
              <li>
                net yield rates displayed in the UI and related calculation
                metadata.
              </li>
            </ul>

            <Subsection title="2.8 Cookies and Similar Technologies" />
            <p>
              The Sites and dashboard may use cookies or similar technologies
              to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>keep you signed in and maintain session state;</li>
              <li>remember preferences; and</li>
              <li>
                understand Service performance and reliability (for example,
                basic analytics and error monitoring).
              </li>
            </ul>
            <p>
              Where required by law, we will obtain consent for non-essential
              cookies. You can usually control cookies through your browser
              settings.
            </p>

            <Section title="3. How We Use Information" />
            <p>
              We use the information described above for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Operating the Services:</strong> creating accounts,
                authenticating access (including passkeys), enabling payments
                and payment requests, executing configured workflows and API
                calls, maintaining logs, and providing dashboards and user
                experiences.
              </li>
              <li>
                <strong>Security and fraud prevention:</strong> protecting
                wallets and signing infrastructure, detecting suspicious
                activity, rate-limiting abusive traffic, enforcing technical and
                usage limits, and investigating security incidents.
              </li>
              <li>
                <strong>Communications:</strong> sending verification messages,
                security alerts, product updates, billing notices, and
                responding to support requests.
              </li>
              <li>
                <strong>Product improvement:</strong> diagnosing errors,
                monitoring reliability, understanding feature usage, and
                improving functionality and performance.
              </li>
              <li>
                <strong>Legal compliance and enforcement:</strong> complying
                with applicable laws (including sanctions and export controls),
                responding to lawful requests, maintaining records for
                tax/accounting purposes, and enforcing our Terms.
              </li>
              <li>
                <strong>Business operations:</strong> internal administration,
                audits, reporting, and corporate governance.
              </li>
            </ul>
            <p>
              We do not use personal information to build behavioral advertising
              profiles and we do not sell personal information.
            </p>

            <Section title="4. Legal Bases for Processing (EEA/UK)" />
            <p>
              For individuals in the European Economic Area ("EEA") or the
              United Kingdom, we process personal data on the following legal
              bases, as applicable:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Performance of a contract:</strong> to provide the
                Services and manage your account.
              </li>
              <li>
                <strong>Legitimate interests:</strong> to operate a secure and
                reliable platform, prevent abuse and fraud, and improve the
                Services.
              </li>
              <li>
                <strong>Compliance with legal obligations:</strong> such as
                sanctions, export controls, and recordkeeping.
              </li>
              <li>
                <strong>Consent:</strong> where required (for example, certain
                marketing communications or non-essential cookies). You can
                withdraw consent at any time.
              </li>
            </ul>

            <Section title="5. How We Share Information" />
            <p>We may share information in limited circumstances:</p>

            <Subsection title="5.1 Service Providers" />
            <p>
              We use third-party providers for functions such as hosting,
              infrastructure, analytics, error tracking, email delivery,
              customer support tooling, and payment processing. These providers
              are permitted to use personal information only to provide services
              to 1Shot API and are contractually required to protect it.
            </p>

            <Subsection title="5.2 Third-Party Integrations and Links" />
            <p>
              If you choose to use third-party integrations (for example,
              workflow tools, wallet providers, onramps/offramps, or DeFi
              protocols), your interactions with those services are governed by
              their terms and policies. We may transmit limited information as
              needed to enable your requested integration (for example, routing
              a request, displaying an onramp, or constructing a transaction for
              signing).
            </p>

            <Subsection title="5.3 Business Transactions" />
            <p>
              If we are involved in a merger, acquisition, financing,
              reorganization, or sale of assets, information may be transferred
              as part of that transaction. Any successor will be asked to honor
              this Privacy Policy or a substantially similar one.
            </p>

            <Subsection title="5.4 Legal and Safety" />
            <p>
              We may disclose information if required by law or valid legal
              process, or if reasonably necessary to enforce legal rights,
              respond to claims, investigate fraud, or protect the safety of
              users or the public.
            </p>
            <p>
              We do not share personal information with third parties for their
              independent advertising or profiling.
            </p>

            <Section title="6. International Transfers" />
            <p>
              The Services are operated from the United States and may be
              supported by infrastructure in other countries. When personal data
              is transferred from regions with specific data-transfer rules
              (such as the EEA or UK) to countries that may not have equivalent
              protection, we use appropriate safeguards where required (for
              example, standard contractual clauses and additional technical
              measures).
            </p>

            <Section title="7. Retention" />
            <p>
              We retain information only as long as reasonably necessary for the
              purposes described in this Privacy Policy, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                for as long as an account is active and for a reasonable period
                afterward for dispute resolution, auditing, and security;
              </li>
              <li>
                for periods required by law for tax, accounting, or regulatory
                reasons; and
              </li>
              <li>
                as long as reasonably necessary to investigate and prevent
                abuse, fraud, or attacks.
              </li>
            </ul>
            <p>
              When information is no longer needed, we delete or anonymize it
              where reasonably possible. Onchain data itself cannot be deleted
              from public blockchains.
            </p>

            <Section title="8. Security" />
            <p>
              We maintain reasonable technical and organizational measures to
              protect information processed by the Services, including
              encryption in transit, access controls, and monitoring of critical
              systems.
            </p>
            <p>
              No system is perfectly secure. You are responsible for using
              strong, unique passwords (if applicable), protecting your API keys
              and device access, safeguarding your passkeys and wallet
              credentials, and rotating credentials promptly if compromise is
              suspected.
            </p>

            <Section title="9. Children" />
            <p>
              The Services are not intended for children under 18. We do not
              knowingly collect personal information from individuals known to
              be under 18. If we learn we have collected such information, we
              will take reasonable steps to delete it. Concerns can be raised at{" "}
              <a
                href="mailto:info@1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                info@1shotapi.com
              </a>
              .
            </p>

            <Section title="10. Your Rights and Choices" />
            <p>
              Depending on where you live, you may have rights regarding your
              personal information, including the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>access the information held about you;</li>
              <li>request correction of inaccurate information;</li>
              <li>request deletion in certain circumstances;</li>
              <li>restrict or object to certain processing; and</li>
              <li>
                receive a copy of your data in a portable format, where
                applicable.
              </li>
            </ul>
            <p>
              Requests can be sent to{" "}
              <a
                href="mailto:info@1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                info@1shotapi.com
              </a>
              . We may need to verify your identity before fulfilling a request.
              We may retain certain information as required by law or where
              there is a compelling legitimate interest (for example, security
              and fraud prevention).
            </p>
            <p>
              Individuals in the EEA/UK also have the right to lodge a complaint
              with their local data protection authority.
            </p>

            <Subsection title="10.1 U.S. State Privacy Disclosures (If Applicable)" />
            <p>
              If you are a resident of a U.S. state with a comprehensive privacy
              law (for example, California, Colorado, Connecticut, Utah,
              Virginia, and others), you may have additional rights, including
              the right to appeal certain decisions. To exercise your rights,
              contact{" "}
              <a
                href="mailto:info@1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                info@1shotapi.com
              </a>
              .
            </p>
            <p>
              We do not sell personal information. We do not share personal
              information for cross-context behavioral advertising.
            </p>

            <Section title="11. Do Not Track" />
            <p>
              There is no widely accepted standard for responding to "Do Not
              Track" signals. The Sites do not currently respond to Do Not Track
              signals. If standards emerge and we adopt them, we may update this
              Privacy Policy.
            </p>

            <Section title="12. Changes to This Policy" />
            <p>
              We may update this Privacy Policy from time to time. The
              "Effective Date" at the top reflects the latest revision. Where
              changes are material, we may provide additional notice (for
              example, by email or a notice in the dashboard or app).
            </p>
            <p>
              Your continued use of the Services after an updated version takes
              effect will be treated as acceptance of the updated Privacy
              Policy.
            </p>

            <Section title="13. Contact" />
            <p>
              Questions, concerns, or requests regarding this Privacy Policy can
              be sent to:
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:info@1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                info@1shotapi.com
              </a>
            </p>
            <div>
              <strong>Postal address:</strong>
              <address className="not-italic mt-1 text-slate-700">
                1Shot API, Inc.
                <br />
                2108 N ST # 4922
                <br />
                Sacramento, CA 95816
              </address>
            </div>
          </div>
        </article>
      </main>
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
