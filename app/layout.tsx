import type { Metadata, Viewport } from "next";
import "./globals.css";
import content from "@/data/content.json";

export const metadata: Metadata = {
  metadataBase: new URL(content.site.url),
  title: {
    default: content.site.title,
    template: `%s | ${content.site.name}`
  },
  description: content.site.description,
  applicationName: `${content.site.name} Portfolio`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: content.site.locale,
    url: content.site.url,
    siteName: `${content.site.name} Portfolio`,
    title: content.site.title,
    description: content.site.description
  },
  twitter: {
    card: "summary_large_image",
    title: content.site.title,
    description: content.site.description
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#10131F",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
