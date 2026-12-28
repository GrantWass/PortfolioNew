import { Analytics } from "@vercel/analytics/react";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.grantwasserman.com"),
  alternates: { canonical: "./" },
  verification: { google: "pjIE_CEOaemvL9AowwkQj0pX5UqWGrT3iFtc7tMLNx0" }, // Search Console, see studio/posting
};

export const viewport = { themeColor: "#eef3f0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.className}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
