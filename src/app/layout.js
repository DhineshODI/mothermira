import { Geist, Geist_Mono } from "next/font/google";

import "./cutom.css";
import "./globals.css";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import EnquiryModalProvider from "./components/EnquiryModalProvider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mother Mira | Real Estate Builders in Chennai for Villas",
  description:
    "Mother Mira, trusted builders in Chennai, creates secure gated villa communities built on transparency and quality, with lasting value for every family.",

  icons: {
    icon: "/images/favicon.png",
  },

  openGraph: {
    title: "Mother Mira | Real Estate Builders in Chennai for Villas",
    description:
      "Mother Mira, trusted builders in Chennai, creates secure gated villa communities built on transparency and quality, with lasting value for every family.",
    url: "https://mothermira.com/",
    siteName: "Mother Mira Industries Limited",
    images: [
      {
        url: "https://mothermira.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mother Mira Industries Limited - Built on Trust",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mother Mira | Real Estate Builders in Chennai for Villas",
    description:
      "Mother Mira, trusted builders in Chennai, creates secure gated villa communities built on transparency and quality, with lasting value for every family.",
    images: ["https://mothermira.com/images/og-image.jpg"],
  },

  verification: {
    google: "QwbAz1Fa9REWTIeg0x25Q_jwH-x3vHacWAoqAVCd7Fo",
  },
};

export default function RootLayout({ children }) {
  return (
    <>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <EnquiryModalProvider>
            <SmoothScroll>
              <main className="flex-1">{children}</main>
              <Footer />
            </SmoothScroll>
          </EnquiryModalProvider>
        </body>

        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=G-CEPR2C9L46"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CEPR2C9L46');
          `}
        </Script>
      </html>
    </>
  );
}
