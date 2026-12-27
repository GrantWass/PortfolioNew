import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  metadataBase: new URL("https://www.grantwasserman.com"),
  alternates: { canonical: "./" },
  verification: { google: "pjIE_CEOaemvL9AowwkQj0pX5UqWGrT3iFtc7tMLNx0" }, // Search Console, see studio/posting
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
