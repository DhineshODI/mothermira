import { Geist, Geist_Mono } from "next/font/google";

import "./cutom.css";
import "./globals.css";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import EnquiryModalProvider from "./components/EnquiryModalProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata = {
//   title: "Built on Trust, Driven by Excellence",
//   description: "Established in Chennai in 1994, Mother Mira Industries Limited delivers value-driven real estate through legal transparency, quality infrastructure, and customer-focused development. We create secure, future-ready spaces designed for comfortable living and lasting value.",
//   icons: {
//     icon: "/images/favicon.png",
//   },
// };

export const metadata = {
  title: "Built on Trust, Driven by Excellence | Mother Mira",
  description:
    "Established in Chennai in 1994, Mother Mira Industries Limited delivers value-driven real estate through legal transparency, quality infrastructure, and customer-focused development. We create secure, future-ready spaces designed for comfortable living and lasting value.",

  icons: {
    icon: "/images/favicon.png",
  },

  openGraph: {
    title: "Built on Trust, Driven by Excellence | Mother Mira",
    description:
      "Established in Chennai in 1994, Mother Mira Industries Limited delivers value-driven real estate through legal transparency, quality infrastructure, and customer-focused development. We create secure, future-ready spaces designed for comfortable living and lasting value.",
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
    title: "Built on Trust, Driven by Excellence | Mother Mira",
    description:
      "Creating secure, future-ready real estate with trust, transparency, and quality since 1994.",
    images: ["https://mothermira.com/images/og-image.jpg"],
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
      </html>
    </>
  );
}
