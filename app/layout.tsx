import type { Metadata } from "next";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import "./globals.css";
import siteContent from "../content/site.json";

export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  metadataBase: new URL("https://www.smardc.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteContent.metadata.title,
    description: siteContent.metadata.motto,
    url: "https://www.smardc.org",
    siteName: siteContent.brand.name,
    locale: "fr_CD",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
