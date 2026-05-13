// Provider-agnostic analytics loader. Decision on which vendor (if any)
// to ship is deferred to the operator: set the relevant env vars at
// build/deploy time and this component renders the correct snippet, or
// nothing at all if no provider is configured.
//
//   NEXT_PUBLIC_PLAUSIBLE_DOMAIN       -> https://plausible.io/js/script.js
//   NEXT_PUBLIC_PLAUSIBLE_SRC          -> override script src (self-hosted)
//
//   NEXT_PUBLIC_GA4_MEASUREMENT_ID     -> G-XXXXXXXXXX (Google Analytics 4)
//
// Both can be set simultaneously. Scripts are rendered into <head> and
// use `defer` (Plausible) / async loader (GA4) so they never block the
// first paint.

type AnalyticsProps = {
  plausibleDomain?: string;
  plausibleSrc?: string;
  ga4Id?: string;
  ga4AnalyticsStorageDefault?: "granted" | "denied";
};

export function Analytics({
  plausibleDomain,
  plausibleSrc,
  ga4Id,
  ga4AnalyticsStorageDefault,
}: AnalyticsProps) {
  const resolvedPlausibleDomain =
    plausibleDomain ?? process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const resolvedPlausibleSrc =
    plausibleSrc ??
    process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ??
    "https://plausible.io/js/script.js";
  const resolvedGa4Id = ga4Id ?? process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  const resolvedGa4AnalyticsStorageDefault =
    ga4AnalyticsStorageDefault ??
    process.env.NEXT_PUBLIC_GA4_ANALYTICS_STORAGE_DEFAULT ??
    "granted";

  const hasPlausible = Boolean(resolvedPlausibleDomain);
  const hasGa4 = Boolean(resolvedGa4Id);

  if (!hasPlausible && !hasGa4) return null;

  return (
    <>
      {hasPlausible ? (
        <script
          defer
          data-domain={resolvedPlausibleDomain}
          src={resolvedPlausibleSrc}
        />
      ) : null}

      {hasGa4 ? (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${resolvedGa4Id}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'${resolvedGa4AnalyticsStorageDefault}'});gtag('js',new Date());gtag('config','${resolvedGa4Id}',{anonymize_ip:true});`,
            }}
          />
        </>
      ) : null}
    </>
  );
}
