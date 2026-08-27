import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { Intro } from "@/components/chrome/Intro";
import { Nav } from "@/components/chrome/Nav";
import { PERSON, SITE, SOCIALS } from "@/lib/content";
import { archivo, jetbrains } from "./fonts";
import "./globals.css";
import "./tech-icons.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: [
    "Wubgzer Alemayehu",
    "Software Engineer",
    "Reinforcement Learning",
    "Cybersecurity",
    "Malware Analysis",
    "Addis Ababa",
    "ASTU",
    "INSA",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: "/",
    locale: "en_US",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: SITE.role,
  email: `mailto:${PERSON.email}`,
  telephone: PERSON.phone,
  url: SITE.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Adama Science and Technology University",
  },
  knowsAbout: [
    "Reinforcement Learning",
    "Machine Learning",
    "Cybersecurity",
    "Malware Analysis",
    "Full Stack Development",
  ],
  sameAs: SOCIALS.filter((social) => !social.href.startsWith("mailto:")).map(
    (social) => social.href,
  ),
};

/**
 * sessionStorage throws in some privacy modes, so the read is guarded — a
 * system boundary, not defensive noise. Failing there just plays the curtain,
 * which is the safe direction.
 */
const INTRO_GATE = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("intro")){d.dataset.intro="done";return}sessionStorage.setItem("intro","1")}catch(e){}var s=function(){document.documentElement.dataset.intro="done"};document.addEventListener("pointerdown",s,{once:true});document.addEventListener("keydown",s,{once:true})})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          // Static string, no user input. Must run before the curtain parses,
          // or a repeat visitor gets a flash of it — worse than no curtain.
          // biome-ignore lint/security/noDangerouslySetInnerHtml: must be inline and blocking
          dangerouslySetInnerHTML={{ __html: INTRO_GATE }}
        />

        <script
          type="application/ld+json"
          // Static object literal built at module scope — no user input reaches it.
          // biome-ignore lint/security/noDangerouslySetInnerHtml: required for JSON-LD
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-2xs focus:uppercase focus:tracking-widest focus:text-void"
        >
          Skip to content
        </a>

        {/* Displacement map for .glass-clear. Must be in the document and
            rendered — width/height 0 rather than display:none.

            scale is deliberately small: this filter drives a 56px-tall pill,
            and anything near the stock 60 throws a smeared ghost rectangle
            outside the element. The filter region is clamped to 100% for the
            same reason. */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <title>Glass refraction filter</title>
          <filter
            id="glass-distortion"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.014"
              numOctaves="2"
              seed="17"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="12"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>

        <Intro />
        <Nav />
        <main id="main">{children}</main>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-fg)",
              fontSize: "13px",
            },
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
