import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./site.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font" });

const title = "Abdullah Graphics | Amazon product design and listing images";
const description =
  "Market research, ideation, product designs and full listing image sets for Amazon brands, produced in batches.";

export const metadata: Metadata = {
  metadataBase: new URL("https://abdullahgraphics.pro"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#d3321e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
