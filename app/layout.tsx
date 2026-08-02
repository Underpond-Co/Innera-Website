import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://innera-app.com"),
  title: {
    default: "INNERA - Tvoj unutrašnji prostor",
    template: "%s | INNERA",
  },
  description:
    "INNERA je mobilna aplikacija za vođenje strukturiranog dnevnika raspoloženja i emocija između terapijskih seansi, povezana sa tvojim terapeutom.",
  icons: { icon: "/logo-cloud.svg" },
  openGraph: {
    title: "INNERA - Tvoj unutrašnji prostor",
    description:
      "Strukturirani dnevnik raspoloženja i emocija između terapijskih seansi, povezan sa tvojim terapeutom.",
    url: "https://innera-app.com",
    siteName: "INNERA",
    locale: "sr_RS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className="h-full antialiased">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
