import { Archivo, Barlow_Condensed, Kalam } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
  display: "swap",
});

export const metadata = {
  title: "BSAC · Business Strategy and Analytics Club, MNNIT Allahabad",
  description:
    "A student-driven initiative under the School of Management Studies, MNNIT Allahabad, bringing together business strategy, consulting, analytics, technology, and innovation. Think Strategically. Analyze Deeply. Build Practically.",
  openGraph: {
    title: "BSAC · Business Strategy and Analytics Club, MNNIT",
    description: "Think Strategically. Analyze Deeply. Build Practically.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#F2F2EE",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${barlow.variable} ${kalam.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets CSS hide pen marks until they are drawn; without JS everything stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
