import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { TWITTER_CARD_BASE, absoluteUrl } from "../lib/site";

const PATH = "/terms-of-service";
const TITLE = "Terms of Service";
const DESCRIPTION =
  "The terms that govern your access to and use of the 1Shot API service.";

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

export default function TermsOfServicePage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-8 py-20">
          <header className="mb-12 border-b border-slate-200 pb-8">
            <div className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa] mb-3">
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-headline mb-4">
              1Shot API Terms of Service
            </h1>
            <p className="text-sm text-slate-500">
              Effective Date: December 17, 2025
            </p>
          </header>

          <div className="prose-legal text-slate-700 leading-relaxed space-y-5">
            <p>
              These Terms of Service ("Terms") govern your access to and use of
              the website at{" "}
              <a
                href="https://www.1shotapi.com"
                className="text-[#239aaa] hover:underline"
              >
                https://www.1shotapi.com
              </a>{" "}
              and all related APIs, SDKs, tools, documentation, and services
              (collectively, the "Service") operated by 1Shot API, Inc.
              ("1Shot API", "we", "us", or "our").
            </p>
            <p>
              By creating an account, integrating our APIs, or otherwise using
              the Service, you agree to be bound by these Terms. If you are
              using the Service on behalf of a company or other legal entity,
              you represent that you have authority to bind that entity, in
              which case "you" and "your" refer to that entity. If you do not
              agree to these Terms, do not use the Service.
            </p>

            <Section title="Changes to These Terms" />
            <p>
              We may update these Terms from time to time. If we make material
              changes, we will update the "Effective Date" at the top of these
              Terms and, where appropriate, provide additional notice (for
              example, by email or an in-product message). Unless otherwise
              stated, the updated Terms will take effect immediately upon
              posting. These Terms replace prior versions. If you used the
              Service before the Effective Date, the prior Terms applied until
              this version became effective. By continuing to access or use the
              Service after the updated Terms become effective, you agree to
              be bound by the updated Terms. If you do not agree to the
              updated Terms, you must stop using the Service.
            </p>

            <Section title="1. Service Overview" />
            <Subsection title="1.1 What 1Shot API Does" />
            <p>
              1Shot API is a developer platform for onchain automation. It
              turns smart contract functions into production-ready API
              endpoints so you can:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Read data from EVM-compatible smart contracts</li>
              <li>Encode, simulate, and estimate gas for contract calls</li>
              <li>Execute contract methods and batches on supported networks</li>
              <li>
                Use managed wallets / smart accounts to send stablecoin and
                other onchain payments
              </li>
              <li>
                Trigger and react to blockchain events via webhooks and
                workflow tools (e.g., n8n, Make, IFTTT, etc.)
              </li>
            </ul>

            <Subsection title="1.2 Non-Custodial Infrastructure" />
            <p>
              1Shot API provides technical infrastructure and orchestration. We:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>do not operate a centralized exchange or marketplace;</li>
              <li>do not hold user deposits in omnibus accounts; and</li>
              <li>
                do not act as your broker, dealer, investment adviser, or
                money transmitter.
              </li>
            </ul>
            <p>
              Where we operate or manage wallets or smart accounts on your
              behalf, we do so purely as a technical service provider, and you
              remain responsible for how those wallets are funded and used.
            </p>

            <Subsection title="1.3 No Control Over Blockchains" />
            <p>
              We do not control public blockchains, smart contracts, or
              protocols you interact with. We cannot:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>guarantee that any transaction will be included in a block;</li>
              <li>reverse or modify transactions; or</li>
              <li>guarantee any particular behavior of a chain, token, or protocol.</li>
            </ul>
            <p>
              You are responsible for selecting contracts, parameters, and
              networks, and for reviewing all transactions before you submit
              or approve them.
            </p>

            <Subsection title="1.4 1ShotPay; Supplemental Terms" />
            <p>
              1Shot API may also offer a payment initiation product branded as
              1ShotPay, including paylinks, QR codes, and payment initiation
              pages and related APIs ("1ShotPay"). If you access or use
              1ShotPay, your use of 1ShotPay is governed by the 1ShotPay Terms
              of Service ("1ShotPay Terms"), which supplement these Terms and
              are incorporated by reference. If there is any conflict between
              the 1ShotPay Terms and these Terms with respect to 1ShotPay, the
              1ShotPay Terms control.
            </p>

            <Section title="2. Eligibility and Account" />
            <Subsection title="2.1 Age Restrictions" />
            <p>
              You must be at least 18 years old and have legal capacity to
              enter into a binding contract.
            </p>

            <Subsection title="2.2 Account Registration" />
            <p>
              To use certain features, you may need to register an account and
              keep your account information accurate and up to date.
            </p>

            <Subsection title="2.3 Account Responsibilities" />
            <p>You are responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                maintaining the confidentiality of your passwords, API keys,
                and access tokens;
              </li>
              <li>
                all activity occurring under your account, whether or not
                authorized by you; and
              </li>
              <li>
                notifying us promptly if you suspect any unauthorized access
                to your account or API keys.
              </li>
            </ul>

            <Section title="3. Definitions" />
            <p>For purposes of these Terms:</p>
            <dl className="space-y-4">
              <Definition term='"API Credentials"'>
                means any keys, tokens, client IDs, or secrets used to
                authenticate to the Service.
              </Definition>
              <Definition term='"Customer Content"'>
                means any data, configuration, code, instructions, or other
                information you or your systems submit to or store in the
                Service (including contract ABIs, addresses, wallet labels,
                workflow configuration, and event handlers).
              </Definition>
              <Definition term='"Output"'>
                means any data returned by the Service in response to your
                use, including:
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>smart contract read results;</li>
                  <li>simulation results;</li>
                  <li>encoded calldata;</li>
                  <li>gas estimates;</li>
                  <li>transaction hashes, receipts, and statuses;</li>
                  <li>wallet or transaction metadata;</li>
                  <li>webhook payloads and event notifications.</li>
                </ul>
              </Definition>
              <Definition term='"End User"'>
                means any individual or entity that uses your product or
                service that is powered by or integrated with the Service.
              </Definition>
              <Definition term='"Personal Data"'>
                means information relating to an identified or identifiable
                natural person processed via the Service on your behalf.
              </Definition>
              <Definition term='"Third-Party Service"'>
                means any third-party product or service integrated with or
                used alongside the Service (e.g., n8n, Make, IFTTT, messaging
                platforms, block explorers).
              </Definition>
              <Definition term='"1ShotPay"'>
                has the meaning in Section 1.4.
              </Definition>
              <Definition term='"1ShotPay Terms"'>
                has the meaning in Section 1.4.
              </Definition>
            </dl>

            <Section title="4. License and Use of the Service" />
            <Subsection title="4.1 License" />
            <p>
              Subject to your compliance with these Terms and payment of
              applicable fees, we grant you a limited, non-exclusive,
              non-transferable, non-sublicensable license to access and use the
              Service and integrate the APIs into your applications,
              workflows, or agents solely for your internal business purposes
              or as otherwise expressly permitted in your plan or order form.
            </p>

            <Subsection title="4.2 API Credentials" />
            <p>You must:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>keep API Credentials secure and confidential;</li>
              <li>
                not embed them in client-side code, mobile apps, or public
                repositories;
              </li>
              <li>
                not share them with any third party except as strictly
                necessary to operate your own services; and
              </li>
              <li>
                promptly revoke or rotate keys if they may have been
                compromised.
              </li>
            </ul>
            <p>
              We may revoke or rotate API Credentials if reasonably necessary
              to protect the Service, other users, or comply with law.
            </p>

            <Subsection title="4.3 Usage & Rate Limits" />
            <p>
              Your use of the Service may be subject to plan-based usage
              limits (e.g., requests per month, number of wallets, workflows,
              or transactions) and rate limits (e.g., requests per second). We
              may monitor usage and enforce these limits by throttling,
              temporary suspension, or requiring you to upgrade your plan.
            </p>

            <Subsection title="4.4 Reservation of Rights" />
            <p>
              Except as expressly granted in these Terms, we and our licensors
              reserve all rights, title, and interest in and to the Service,
              including all software, APIs, interfaces, Documentation,
              designs, and underlying technology.
            </p>

            <Section title="5. Blockchain Transactions and Wallets" />
            <Subsection title="5.1 Irreversible Transactions" />
            <p>
              Blockchain transactions are typically irreversible once
              broadcast and included in a block. You are solely responsible
              for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                verifying recipient addresses, contract addresses, function
                selectors, parameters, and network choices;
              </li>
              <li>
                reviewing any transaction previews, simulations, or gas
                estimates; and
              </li>
              <li>
                confirming that you are willing to bear the gas fees, protocol
                fees, and potential losses associated with each transaction.
              </li>
            </ul>

            <Subsection title="5.2 Managed Wallets / Smart Accounts" />
            <p>
              If you use 1Shot API-managed wallets or smart accounts:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                they may be created, configured, and orchestrated by us, but
                are intended for non-custodial use;
              </li>
              <li>
                you remain responsible for funding those accounts and for all
                transactions executed from them;
              </li>
              <li>
                you must not share any recovery mechanism, signing authority,
                or credentials with unauthorized parties.
              </li>
            </ul>
            <p>
              For 1Shot API-managed wallets or smart accounts, you instruct us
              to generate and hold the cryptographic keys or other signing
              material necessary to operate those wallets solely so that we
              can sign and relay transactions that you or your integrations
              initiate. We will apply commercially reasonable safeguards to
              protect such keys in accordance with Section 11.3, but you
              understand that digital assets associated with those wallets
              remain on public blockchains and are not held by us in omnibus
              or custodial accounts.
            </p>

            <Subsection title="5.3 No Contract Review or Endorsement" />
            <p>
              We do not audit or review smart contracts or tokens you
              interact with, and we do not endorse any particular protocol,
              token, or onchain strategy. Any annotations, prompts, or labels
              we provide are for developer convenience only and do not
              constitute security audits, legal advice, financial advice, or
              investment recommendations.
            </p>

            <Subsection title="5.4 Digital Assets and Stablecoins (Including USDC)" />
            <p>
              The Service may facilitate transactions involving digital
              assets, including stablecoins such as USDC and other supported
              tokens. Digital assets are not legal tender, are not bank
              deposits, and are not insured by the FDIC, SIPC, or any similar
              protections. Even "stablecoins" may lose value, become illiquid,
              or deviate from their intended peg due to market conditions,
              issuer actions, smart contract features, regulatory actions, or
              other risks.
            </p>
            <p>
              Some tokens and smart contracts may include features that can
              restrict, freeze, block, claw back, or otherwise affect
              transfers. Such features are determined by token issuers and
              smart contract code and are outside of 1Shot API's control.
              1Shot API does not issue digital assets and does not guarantee
              any asset's value, redemption, availability, or 1:1 peg.
            </p>
            <p>
              You are solely responsible for evaluating digital asset risks
              and for determining and satisfying any tax or reporting
              obligations arising from your use of the Service.
            </p>

            <Subsection title="5.5 Supported Networks and Assets May Change" />
            <p>
              Supported networks, tokens, and features may change over time.
              We may add, remove, or modify supported networks, token
              support, or functionality at any time, including for legal,
              technical, security, or liquidity reasons. You are responsible
              for verifying support before building or relying on a given
              network, token, or feature.
            </p>

            <Section title="6. Your Responsibilities" />
            <p>You are solely responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                the design and operation of your applications, workflows,
                agents, and automations that use the Service;
              </li>
              <li>
                selecting which contracts, chains, tokens, and counterparties
                to interact with;
              </li>
              <li>
                complying with all applicable laws, regulations, and industry
                rules (including financial, consumer protection, AML/CTF,
                sanctions, and privacy laws) in each jurisdiction where you
                and your End Users are located;
              </li>
              <li>
                providing any required notices and obtaining any required
                consents from End Users.
              </li>
            </ul>
            <p className="bg-cyan-50/60 border-l-4 border-[#239aaa] p-4 rounded-r-lg text-slate-800 font-semibold uppercase tracking-wide text-sm">
              You must ensure your End Users are bound by terms that are at
              least as protective of 1Shot API as these Terms.
            </p>

            <Section title="7. End Users" />
            <Subsection title="7.1 Responsibility for End Users" />
            <p>
              If you use the Service to provide products or services to End
              Users, you are solely responsible for all such products and
              services and for your relationships with End Users. As between
              you and 1Shot API, you are solely responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                all information, content, and instructions you or your End
                Users provide;
              </li>
              <li>
                all transactions that you or your End Users initiate, approve,
                or interact with; and
              </li>
              <li>
                providing any required disclosures, obtaining any required
                consents, and handling any complaints or disputes with End
                Users.
              </li>
            </ul>

            <Subsection title="7.2 No Liability to End Users" />
            <p>
              1Shot API has no obligation or liability to any End User, and
              our obligations under these Terms are owed only to you. Your
              obligations or liability to any End User will not increase or
              expand 1Shot API's obligations or liability under these Terms.
            </p>

            <Subsection title="7.3 No Third-Party Beneficiaries" />
            <p>
              End Users and other third parties do not have any rights or
              remedies under or in connection with these Terms. There are no
              third-party beneficiaries to these Terms.
            </p>

            <Subsection title="7.4 Carve-Out for 1ShotPay Users" />
            <p>
              If you access or use 1ShotPay (for example, as a payee or payer
              on a paylink or QR code), your rights and obligations for
              1ShotPay are governed by the 1ShotPay Terms. This Section 7
              does not limit or override any rights or obligations that apply
              under the 1ShotPay Terms with respect to 1ShotPay.
            </p>

            <Section title="8. Acceptable Use" />
            <p>
              You must not, and must not allow anyone else to, directly or
              indirectly:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                use the Service for any illegal, fraudulent, or malicious
                purpose;
              </li>
              <li>
                use the Service to launder money, finance terrorism, evade
                sanctions, or otherwise violate AML/CTF or sanctions laws;
              </li>
              <li>
                interfere with or disrupt the security, integrity, or
                performance of the Service or any related network;
              </li>
              <li>
                reverse engineer, decompile, or attempt to derive the source
                code or underlying models of any part of the Service (except
                to the extent such restriction is prohibited by law);
              </li>
              <li>
                circumvent or attempt to circumvent any usage, rate limits,
                geofencing, IP blocking, or access controls, including by
                using VPNs, proxies, Tor, or similar technologies to evade
                such controls;
              </li>
              <li>
                probe, scan, or test the vulnerability of the Service or any
                related system;
              </li>
              <li>
                use the Service to develop or train a directly competing
                service that replicates core functionality of 1Shot API;
              </li>
              <li>
                submit content that is unlawful, infringes third-party rights,
                or contains viruses, malware, or other harmful code.
              </li>
            </ul>
            <p>
              We may suspend or terminate your access immediately for any
              suspected or actual breach of this Section.
            </p>

            <Section title="9. Compliance, Sanctions & Geographic Restrictions" />
            <Subsection title="9.1 Sanctions & Restricted Parties" />
            <p>
              You represent and warrant that you are not (and, if you are an
              entity, none of your directors, officers, or beneficial owners
              are not) on any list of sanctioned or restricted parties
              maintained by the United States (including OFAC's Specially
              Designated Nationals ("SDN") or Sectoral Sanctions
              Identification ("SSI") lists), the United Nations, the European
              Union, the United Kingdom, or any other applicable sanctions
              authority, and are not owned or controlled by any such
              sanctioned party, and will not use the Service for or on behalf
              of any sanctioned party.
            </p>

            <Subsection title="9.2 Restricted Jurisdictions" />
            <p>
              You may not access or use the Service if you are located,
              organized, or resident in a jurisdiction that is subject to
              comprehensive sanctions or embargoes by the United States, the
              European Union, the United Kingdom, the United Nations, or
              another applicable authority (for example, as of the date of
              these Terms: Cuba, Iran, North Korea, Syria, and certain
              regions of Ukraine) or are otherwise prohibited under applicable
              law from receiving or using the Service. We may update the list
              of restricted jurisdictions from time to time to reflect
              changes in sanctions laws.
            </p>

            <Subsection title="9.3 No Circumvention (VPN / Proxy)" />
            <p>
              You must not use any VPN, proxy, anonymization service, or
              similar technology for the purpose of:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                masking your true location to appear as though you are in a
                permitted jurisdiction when you are not;
              </li>
              <li>
                enabling access to the Service from, or on behalf of, a
                restricted jurisdiction or sanctioned party; or
              </li>
              <li>any other such nefarious purposes.</li>
            </ul>
            <p>
              If we reasonably believe you are using such tools to circumvent
              geographic or sanctions-related controls, we may suspend or
              terminate your access.
            </p>

            <Subsection title="9.4 AML / CTF Obligations" />
            <p>You are solely responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                conducting any know-your-customer (KYC), sanctions screening,
                and transaction monitoring required by law in relation to
                your use of the Service and your End Users;
              </li>
              <li>
                ensuring that transactions executed through the Service do
                not involve proceeds of crime or unlawful activity; and
              </li>
              <li>
                immediately suspending use of the Service and notifying us if
                you become subject to an investigation, enforcement action,
                or sanctions designation that would make your continued use
                unlawful.
              </li>
            </ul>

            <Subsection title="9.5 Export Control" />
            <p>
              You must comply with all applicable export control and
              technology transfer laws. You may not export, re-export, or
              allow access to the Service in violation of such laws,
              including to any prohibited jurisdictions or persons.
            </p>

            <Section title="10. Fees, Billing & Taxes" />
            <Subsection title="10.1 Fees" />
            <p>
              Fees for the Service and plan details are described on our
              pricing page or in your order form.
            </p>

            <Subsection title="10.2 Billing" />
            <p>Unless otherwise stated:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                fees are charged on a recurring basis (e.g., monthly or
                annually) and/or based on your actual usage; and
              </li>
              <li>
                you authorize us (and our payment processors) to charge your
                designated payment method for all applicable fees.
              </li>
            </ul>
            <p>
              If payment fails or is not received when due, we may suspend or
              limit your access to the Service.
            </p>

            <Subsection title="10.3 No Refunds" />
            <p>
              Except where required by law or expressly stated otherwise, all
              fees are non-refundable.
            </p>

            <Subsection title="10.4 Taxes" />
            <p>
              Fees are exclusive of taxes. You are responsible for any
              applicable taxes (other than our income taxes), and we may
              charge such taxes when required by law.
            </p>

            <Section title="11. Data, Privacy & Security" />
            <Subsection title="11.1 Customer Content and Output" />
            <p>As between you and 1Shot API:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>you retain all rights in your Customer Content;</li>
              <li>
                subject to these Terms and applicable law, you may use Output
                for any lawful purpose;
              </li>
              <li>
                we may access and use Customer Content and Output (including
                account identifiers, usage logs, and transaction data
                associated with 1Shot API-managed wallets or smart accounts)
                solely as necessary to provide, maintain, secure, and improve
                the Service, to prevent or address service, security, or
                technical issues, to comply with law, and to enforce these
                Terms.
              </li>
            </ul>

            <Subsection title="11.2 Privacy Policy" />
            <p>
              Our handling of Personal Data is described in our{" "}
              <a
                href="/privacy-policy"
                className="text-[#239aaa] hover:underline"
              >
                Privacy Policy
              </a>
              , which is incorporated by reference into these Terms. The
              Privacy Policy applies to both 1Shot API and 1ShotPay, including
              paylink and QR code payment initiation pages.
            </p>

            <Subsection title="11.3 Security" />
            <p>
              We implement commercially reasonable technical and
              organizational measures to protect Customer Content against
              accidental or unlawful destruction, loss, or unauthorized
              access. However, no system is perfectly secure, and you are
              responsible for securing your own infrastructure and promptly
              notifying us if you suspect a security issue related to your
              use of the Service.
            </p>

            <Subsection title="11.4 Data Processing (Business Customers)" />
            <p>
              To the extent you provide Personal Data to the Service for
              processing on your behalf, you represent and warrant that you
              have provided all required notices and obtained all required
              consents, and that you have the right to provide such Personal
              Data to 1Shot API for processing. Where required by law, we will
              provide a data processing addendum ("DPA") on request.
            </p>

            <Section title="12. Intellectual Property" />
            <Subsection title="12.1 Our IP" />
            <p>
              All rights, title, and interest in and to the Service
              (including, but not limited to, software, APIs, models,
              documentation, designs, and branding) are owned by 1Shot API or
              our licensors. We reserve all rights not expressly granted to
              you under these Terms.
            </p>

            <Subsection title="12.2 Your IP" />
            <p>
              You retain ownership of your applications, workflows, smart
              contracts, and Customer Content. You grant us a non-exclusive,
              worldwide, royalty-free license to use Customer Content solely
              to provide, maintain, secure, and improve the Service.
            </p>

            <Subsection title="12.3 Feedback" />
            <p>
              If you provide any suggestions, ideas, or other feedback about
              the Service ("Feedback"), you grant us a perpetual, irrevocable,
              worldwide, royalty-free license to use and exploit such Feedback
              for any purpose, without obligation or compensation to you.
            </p>

            <Section title="13. Confidentiality" />
            <p>
              Each party ("Receiving Party") may receive confidential or
              proprietary information from the other ("Disclosing Party") in
              connection with the Service ("Confidential Information"). The
              Receiving Party will:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                use Confidential Information only to perform its obligations
                or exercise its rights under these Terms;
              </li>
              <li>
                protect Confidential Information using at least reasonable
                care; and
              </li>
              <li>
                not disclose Confidential Information to any third party
                except to personnel, contractors, or advisors who need to
                know it and are bound by confidentiality obligations.
              </li>
            </ul>
            <p>
              Confidential Information does not include information that is
              or becomes public through no fault of the Receiving Party, was
              lawfully known to the Receiving Party before disclosure, is
              received from a third party without breach of any duty, or is
              independently developed without use of the Disclosing Party's
              Confidential Information.
            </p>
            <p>
              The Receiving Party may disclose Confidential Information if
              required by law, subpoena, or court order, provided it (where
              legally permitted) gives the Disclosing Party reasonable notice
              and cooperates in any effort to limit the disclosure.
            </p>

            <Section title="14. Service Changes, Availability & Support" />
            <Subsection title="14.1 Service Changes" />
            <p>
              We may update, modify, or discontinue parts of the Service at
              any time, including adding or removing features, supporting new
              chains, or deprecating endpoints.
            </p>

            <Subsection title="14.2 Availability" />
            <p>
              We use reasonable efforts to keep the Service available but do
              not guarantee uptime. Maintenance, internet issues, node
              provider outages, blockchain network disruptions, and other
              factors may affect availability.
            </p>

            <Subsection title="14.3 Support" />
            <p>
              Support, if any, is provided according to your plan or a
              separate written agreement.
            </p>

            <Section title="15. Disclaimers" />
            <p className="font-semibold uppercase text-sm tracking-wide text-slate-800">
              To the maximum extent permitted by applicable law:
            </p>
            <ul className="list-disc pl-6 space-y-2 uppercase text-xs tracking-wide font-semibold text-slate-700">
              <li>
                The Service, including all Output, is provided "as is" and "as
                available";
              </li>
              <li>
                We disclaim all warranties, whether express, implied, or
                statutory, including any implied warranties of
                merchantability, fitness for a particular purpose, title, and
                non-infringement;
              </li>
              <li>
                We do not warrant that the Service will be uninterrupted,
                error-free, or free from security vulnerabilities;
              </li>
              <li>
                We do not warrant or guarantee the behavior of any blockchain,
                smart contract, token, or third-party service, including
                confirmation of transactions, finality, or the value of any
                digital asset.
              </li>
            </ul>
            <p>
              Nothing in the Service constitutes legal, financial, investment,
              or tax advice. You are solely responsible for any decisions
              made based on the Service or Output.
            </p>

            <Section title="16. Limitation of Liability" />
            <p className="font-semibold uppercase text-sm tracking-wide text-slate-800">
              To the maximum extent permitted by law:
            </p>
            <Subsection title="16.1 No Indirect Damages" />
            <p className="uppercase text-xs tracking-wide font-semibold text-slate-700">
              Neither party will be liable for any indirect, incidental,
              consequential, special, or punitive damages, or any loss of
              profits, revenue, goodwill, or data, arising out of or related
              to these Terms or the Service, even if advised of the
              possibility of such damages.
            </p>
            <Subsection title="16.2 Liability Cap" />
            <p className="uppercase text-xs tracking-wide font-semibold text-slate-700">
              Except for: (A) your payment obligations; (B) your
              indemnification obligations; and (C) liability that cannot be
              limited under applicable law, each party's total aggregate
              liability arising out of or relating to these Terms will not
              exceed the amounts paid by you to 1Shot API for the Service in
              the twelve (12) months before the event giving rise to the
              claim.
            </p>
            <Subsection title="16.3 No Liability for End User Amounts" />
            <p className="uppercase text-xs tracking-wide font-semibold text-slate-700">
              In no event shall 1Shot API be liable for any amounts you are
              obligated to pay or voluntarily pay to any end user or other
              third party.
            </p>

            <Section title="17. Indemnification" />
            <p>
              You will defend, indemnify, and hold harmless 1Shot API and our
              affiliates, officers, directors, employees, and agents from and
              against any claims, damages, losses, liabilities, costs, and
              expenses (including reasonable attorneys' fees) arising out of
              or related to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>your use of the Service;</li>
              <li>your violation of these Terms or applicable law;</li>
              <li>
                your applications, workflows, smart contracts, or transactions
                with End Users.
              </li>
            </ul>

            <Section title="18. Term, Suspension & Termination" />
            <Subsection title="18.1 Term" />
            <p>These Terms remain in effect while you use the Service.</p>

            <Subsection title="18.2 Suspension" />
            <p>We may suspend or limit your access if we reasonably believe:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>you are in breach of these Terms;</li>
              <li>your use poses a security, legal, or financial risk; or</li>
              <li>your account is overdue.</li>
            </ul>

            <Subsection title="18.3 Termination" />
            <p>Either party may terminate these Terms:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                for convenience, by closing your account (with any amounts
                owed remaining due); or
              </li>
              <li>
                for cause, if the other party materially breaches these Terms
                and fails to cure within thirty (30) days after written
                notice.
              </li>
            </ul>

            <Subsection title="18.4 Data Retention" />
            <p>
              Upon termination, your right to access the Service ends. We may
              retain or delete Customer Content, if any, in accordance with
              our standard data retention policies and legal obligations.
            </p>

            <Section title="19. Governing Law & Dispute Resolution" />
            <Subsection title="19.1 Governing Law" />
            <p>
              These Terms and any dispute, claim, or controversy arising out
              of or relating to them or the Service (collectively,
              "Disputes") are governed by the laws of the State of Delaware,
              without regard to its conflict-of-laws principles, except that
              the U.S. Federal Arbitration Act governs the interpretation and
              enforcement of this Section 19.
            </p>

            <Subsection title="19.2 Agreement to Arbitrate" />
            <p>
              Except as expressly provided in Section 19.3 (Exceptions)
              below, you and 1Shot API agree that any Dispute between you and
              us will be resolved exclusively by binding, individual
              arbitration.
            </p>
            <p className="bg-cyan-50/60 border-l-4 border-[#239aaa] p-4 rounded-r-lg text-slate-800 font-semibold">
              You and 1Shot API each waive the right to a trial in court
              (including a jury trial) and the right to have any Dispute
              resolved by a judge or jury.
            </p>

            <Subsection title="19.3 Exceptions (Injunctive Relief and Small Claims)" />
            <p>This agreement to arbitrate does not apply to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                individual claims that may be brought in small claims court
                if they qualify; and
              </li>
              <li>
                either party's right to seek temporary or preliminary
                injunctive or other equitable relief in any court of
                competent jurisdiction, in order to prevent or stop actual or
                threatened infringement, misappropriation, or violation of
                that party's intellectual property rights or Confidential
                Information, or to preserve the status quo pending
                arbitration.
              </li>
            </ul>

            <Subsection title="19.4 Arbitration Rules and Process" />
            <p>
              The arbitration will be administered by the American
              Arbitration Association ("AAA") under its Commercial
              Arbitration Rules and, where applicable, its Supplementary
              Procedures for Consumer-Related Disputes (collectively, the
              "AAA Rules"), as modified by these Terms. The arbitration will
              be conducted by a single arbitrator. Unless you and 1Shot API
              agree otherwise, the seat and place of arbitration will be San
              Francisco, California, U.S.A., and the arbitration may be
              conducted in person, by video conference, or by other remote
              means as the arbitrator deems appropriate. The language of the
              arbitration will be English. The arbitrator has the authority
              to grant any relief that would be available in court under law
              or in equity, consistent with these Terms, and the award shall
              be final and binding on you and 1Shot API. Judgment on the
              arbitral award may be entered and enforced in any court of
              competent jurisdiction.
            </p>

            <Subsection title="19.5 Class Action and Representative Action Waiver" />
            <p>
              To the maximum extent permitted by law, you and 1Shot API agree
              that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                any arbitration or court proceeding will be conducted only on
                an individual basis; and
              </li>
              <li>
                neither you nor 1Shot API will seek to have any Dispute heard
                as a class action, collective action, private attorney
                general action, or in any other proceeding in which either
                party acts or proposes to act in a representative capacity.
              </li>
            </ul>
            <p>
              The arbitrator may not consolidate more than one person's or
              entity's claims or otherwise preside over any form of
              representative or class proceeding.
            </p>

            <Subsection title="19.6 Time Limit to Bring Claims" />
            <p>
              To the fullest extent permitted by law, you and 1Shot API agree
              that any Dispute (other than 1Shot API's claims for
              infringement, misappropriation, or violation of 1Shot API's
              intellectual property rights or Confidential Information) must
              be filed within one (1) year after the cause of action arose;
              otherwise, the claim is permanently barred.
            </p>

            <Subsection title="19.7 Confidentiality of Proceedings" />
            <p>
              The parties will keep confidential the existence of the
              arbitration, the arbitration proceeding, and any related
              rulings or awards, except to the extent disclosure is required
              to prepare for or conduct the arbitration, to enforce or
              challenge the award in court, or as otherwise required by law.
            </p>

            <Section title="20. Miscellaneous" />
            <Subsection title="20.1 Entire Agreement" />
            <p>
              These Terms, together with any order form or addenda, the
              1ShotPay Terms (if applicable), and our{" "}
              <a
                href="/privacy-policy"
                className="text-[#239aaa] hover:underline"
              >
                Privacy Policy
              </a>
              , constitute the entire agreement between you and us regarding
              the Service and supersede any prior or contemporaneous
              agreements on that subject.
            </p>

            <Subsection title="20.2 Assignment" />
            <p>
              You may not assign or transfer these Terms, in whole or in
              part, without our prior written consent, and any attempted
              assignment in violation of this Section is void. We may assign
              or transfer these Terms without restriction, including to an
              affiliate or in connection with a merger, acquisition,
              corporate reorganization, or sale of assets.
            </p>

            <Subsection title="20.3 Relationship of the Parties" />
            <p>
              The parties are independent contractors. These Terms do not
              create any partnership, joint venture, agency, or employment
              relationship.
            </p>

            <Subsection title="20.4 Severability" />
            <p>
              If any provision of these Terms is held to be invalid, illegal,
              or unenforceable, the remaining provisions will remain in full
              force and effect, and the invalid provision will be replaced by
              a valid provision that most closely reflects the parties'
              original intent.
            </p>

            <Subsection title="20.5 No Waiver" />
            <p>
              A failure or delay by either party to enforce any right or
              provision of these Terms will not constitute a waiver of that
              right or provision.
            </p>

            <Subsection title="20.6 Venue for Non-Arbitrable Claims and Award Enforcement" />
            <p>
              To the extent any Dispute is found not to be subject to
              arbitration (whether because an exception applies or a court of
              competent jurisdiction so determines), the parties agree that
              such Dispute will be brought exclusively in the state and
              federal courts located in San Francisco County, California,
              U.S.A., and each party irrevocably submits to the personal
              jurisdiction and venue of such courts for such purposes. Either
              party may also seek to confirm, enforce, or vacate an
              arbitration award in those courts.
            </p>

            <Subsection title="20.7 Force Majeure" />
            <p>
              We are not liable for any failure or delay in performance to
              the extent caused by events beyond our reasonable control,
              including acts of God, natural disasters, war, terrorism,
              riots, labor disputes, governmental actions, failures of
              telecommunications or internet services, or major failures of
              underlying blockchain networks or node providers.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Section({ title }: { title: string }) {
  return (
    <h2 className="text-2xl font-extrabold text-slate-900 font-headline mt-12 mb-2 scroll-mt-24">
      {title}
    </h2>
  );
}

function Subsection({ title }: { title: string }) {
  return (
    <h3 className="text-lg font-bold text-slate-900 font-headline mt-6 mb-1">
      {title}
    </h3>
  );
}

function Definition({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="font-semibold text-slate-900 inline">{term} </dt>
      <dd className="inline">{children}</dd>
    </div>
  );
}
