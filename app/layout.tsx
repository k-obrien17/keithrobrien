import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { GoogleAnalytics } from "@/components/google-analytics";

// Archivo is the one typeface for the whole site (the Night look). next/font
// self-hosts and subsets it, so there's no Google Fonts <link>.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

// Runs before first paint: applies a returning reader's saved light-background
// choice so essays never load dark and then flip (see reading-surface.tsx).
const READING_SCRIPT =
  'try{if(localStorage.getItem("reading-surface")==="paper")document.documentElement.dataset.reading="paper"}catch(e){}';

const SITE_URL = "https://www.keithrobrien.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "Keith O'Brien: Content Strategist, Builder/Operator",
    template: "%s · Keith O'Brien",
  },
  description:
    "Keith O'Brien is a content strategist and builder/operator with 700+ published pieces of executive thought leadership. Proprietor of Total Emphasis.",
  openGraph: {
    title: "Keith O'Brien, Content Strategist and Builder/Operator",
    description:
      "Keith O'Brien is a content strategist and builder/operator with 700+ published pieces of executive thought leadership. Proprietor of Total Emphasis.",
    url: SITE_URL,
    siteName: "Keith O'Brien",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien, Content Strategist and Builder/Operator",
    description:
      "Keith O'Brien is a content strategist and builder/operator with 700+ published pieces of executive thought leadership. Proprietor of Total Emphasis.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Keith O'Brien",
      alternateName: "Keith R. O'Brien",
      url: SITE_URL,
      jobTitle: "Content Strategist",
      description:
        "Keith O'Brien is a content strategist, builder/operator, and tinkerer who creates a lot of content: 700+ published pieces of executive thought leadership across bylines, LinkedIn, newsletters, and white papers, plus the systems that make that output possible. He is the proprietor and lead consultant of Total Emphasis, a Brooklyn content systems, strategy, and ghostwriting firm that helps B2B founders, executives, and their organizations turn what they know into thought leadership people read. Based in Brooklyn.",
      disambiguatingDescription:
        "Content strategist and builder/operator, proprietor of Total Emphasis. Based in Brooklyn, New York. Not the late Cardinal Keith O'Brien of Scotland, the Irish boxer, or the longform journalist Keith O'Brien who authored Paradise Falls and Outside Shot.",
      homeLocation: {
        "@type": "Place",
        name: "Brooklyn, New York",
      },
      alumniOf: [
        {
          "@type": "Organization",
          name: "PRWeek",
          url: "https://www.prweek.com",
        },
        {
          "@type": "Organization",
          name: "Haymarket Media Group",
          url: "https://www.haymarket.com",
        },
      ],
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "Content Strategist and Builder/Operator",
          occupationalCategory: "Content Strategy",
        },
        {
          "@type": "Occupation",
          name: "Editor-in-Chief, PRWeek (former)",
          occupationalCategory: "Journalism",
        },
      ],
      knowsAbout: [
        "Operator-Ghostwriting",
        "Executive Ghostwriting",
        "B2B Content Strategy",
        "Executive Thought Leadership",
        "Executive Communications",
        "LinkedIn Ghostwriting",
        "Bylined Article Placement",
        "AI-Assisted Writing",
        "Editorial Workflow Design",
        "Founder-Led Content",
        "AI Overview Optimization",
        "Generative Engine Optimization",
        "Newsletter Strategy",
        "Personal Branding",
        "SEO Content",
        "Longform Content",
        "Whitepapers",
        "Sales Enablement Content",
        "Content Systems",
        "Trade Press Pitching",
        "AdTech",
        "MarTech",
        "SaaS",
        "Fintech",
        "Software Development",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Total Emphasis",
        url: "https://www.totalemphasis.com",
      },
      sameAs: [
        "https://www.linkedin.com/in/keithobrien/",
        "https://github.com/k-obrien17",
        "https://www.totalemphasis.com",
        "https://muckrack.com/keithobrien",
        "https://www.141miles.com",
        "https://www.thediffraction.com",
        "https://www.keithrobrien.com/bylines",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Keith O'Brien",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: READING_SCRIPT }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
        <Nav />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
