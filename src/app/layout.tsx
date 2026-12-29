import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import { MESSAGES } from "@/lib/i18n";
import { legalSite } from "@/lib/legal";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const description =
  "Für Teams, die sich gegenseitig Feedback geben: Tandem teilt die Feedback-Partner ein – Runde für Runde, ohne dass sich ein Paar wiederholt.";

export const metadata: Metadata = {
  metadataBase: new URL(legalSite.url),
  title: MESSAGES.de.pageTitle,
  description,
  applicationName: "Tandem",
  openGraph: {
    siteName: "Tandem",
    title: MESSAGES.de.pageTitle,
    description,
    type: "website",
    locale: "de_DE",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tandem – Jede Runde ein neues Gegenüber." }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f2eb" },
    { media: "(prefers-color-scheme: dark)", color: "#141311" },
  ],
};

// Applies the saved theme and language before the first paint to avoid a flash (key: SETTINGS_KEY in lib/settings).
const settingsScript = `try{var s=JSON.parse(localStorage.getItem("tandem:settings")||"{}");if(s.theme==="light"||s.theme==="dark")document.documentElement.dataset.theme=s.theme;if(s.locale)document.documentElement.lang=s.locale}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={fraunces.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: settingsScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
