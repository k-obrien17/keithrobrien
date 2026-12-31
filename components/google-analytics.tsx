import Script from "next/script";
import analytics from "@/content/site/analytics.json";

// Google Analytics 4. The measurement ID (looks like "G-XXXXXXXXXX") lives in
// content/site/analytics.json; while it is empty nothing loads. Page views on
// in-site navigation are counted by GA's own enhanced measurement. It only
// loads on the live Vercel site, so local runs and test copies don't count as
// visits.
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;

export function GoogleAnalytics() {
  const id = analytics.googleAnalyticsId.trim();
  if (process.env.VERCEL_ENV !== "production") return null;
  if (!GA_ID_PATTERN.test(id)) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${id}");`}
      </Script>
    </>
  );
}
