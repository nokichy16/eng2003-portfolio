import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`),
  title: "Engineering Communication Portfolio | Noki Abdul Muiz Chowdhury",
  description:
    "ENG 2003 work and reflection by Noki Abdul Muiz Chowdhury, including technical writing, audience adaptation, interview communication, and CFD visualization.",
  openGraph: {
    title: "Engineering Communication Portfolio",
    description: "Technical communication, professional growth, and a flapping-airfoil CFD project.",
    type: "website",
    images: [{ url: "./og.png", width: 1732, height: 909, alt: "Engineering Communication Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Communication Portfolio",
    description: "Technical communication, professional growth, and a flapping-airfoil CFD project.",
    images: ["./og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
