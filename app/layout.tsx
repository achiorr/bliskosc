import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import FacebookPixel from "@/components/FacebookPixel";
import CookieBanner from "@/components/CookieBanner";
import { GA_MEASUREMENT_ID, GOOGLE_ADS_ID } from "@/lib/pixel";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bliskosc.szczesliwi-razem.pl"),
  title: "24 dni do większej bliskości — przewodnik po bliskości dla par | Szczęśliwi Razem",
  description:
    "Codzienne praktyki bliskości dla par: dotyk, wdzięczność, obecność i wspólna radość. Praktyczny przewodnik Uli i Krzyśka Głowackich z pakietem materiałów.",
  openGraph: {
    title: "24 dni do większej bliskości — przewodnik po bliskości dla par",
    description:
      "Jedna mała rzecz dziennie, często na minutę albo dwie. Tak wraca ścieżka do siebie.",
    url: "https://bliskosc.szczesliwi-razem.pl",
    siteName: "24 dni do większej bliskości — Szczęśliwi Razem",
    locale: "pl_PL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FDFCF8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${playfair.variable} ${montserrat.variable} scroll-smooth`}>
      <head>
        {/* Google Consent Mode v2 Default Configuration */}
        <Script
          id="google-consent-mode"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              var isGranted = false;
              try {
                isGranted = document.cookie.indexOf('cookie_consent=granted') !== -1 || localStorage.getItem('cookie_consent') === 'granted';
              } catch(e) {}

              var defaultStatus = isGranted ? 'granted' : 'denied';

              gtag('consent', 'default', {
                'analytics_storage': defaultStatus,
                'ad_storage': defaultStatus,
                'ad_user_data': defaultStatus,
                'ad_personalization': defaultStatus,
                'wait_for_update': 500
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FDFCF8] text-[#2A3152] font-sans antialiased selection:bg-[#AC1644] selection:text-[#FDFCF8]">
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
        {GOOGLE_ADS_ID && (
          <Script
            id="google-ads-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                if (typeof window.gtag === 'function') {
                  window.gtag('config', '${GOOGLE_ADS_ID}');
                }
              `,
            }}
          />
        )}
        <FacebookPixel />
        {children}
        {/* Za {children}: skip-link ma byc pierwszym przystankiem Tab, nie link w banerze. */}
        <CookieBanner />
      </body>
    </html>
  );
}
