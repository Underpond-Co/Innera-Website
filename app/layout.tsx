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
    "INNERA je privatni digitalni dnevnik raspoloženja, emocija i iskustava. Prati promene kroz vreme i, kada želiš, poveži svoj dnevnik sa stručnjakom.",
  keywords: [
    "INNERA",
    "dnevnik raspoloženja",
    "mentalno zdravlje",
    "psihoterapija",
    "terapija",
    "dnevnik emocija",
    "aplikacija za terapiju",
    "podrška između seansi",
  ],
  applicationName: "INNERA",
  authors: [{ name: "INNERA" }],
  creator: "INNERA",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "INNERA - Tvoj unutrašnji prostor",
    description:
      "Privatni dnevnik raspoloženja, emocija i iskustava. Prati promene kroz vreme i poveži se sa stručnjakom kada želiš.",
    url: "https://innera-app.com",
    siteName: "INNERA",
    locale: "sr_RS",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "INNERA - Tvoj unutrašnji prostor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INNERA - Tvoj unutrašnji prostor",
    description:
      "Privatni dnevnik raspoloženja, emocija i iskustava. Prati promene kroz vreme i poveži se sa stručnjakom kada želiš.",
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "INNERA",
  description:
    "Privatni dnevnik raspoloženja, emocija i iskustava. Prati promene kroz vreme i poveži se sa stručnjakom kada želiš.",
  operatingSystem: "iOS, Android",
  applicationCategory: "HealthApplication",
  inLanguage: "sr",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  publisher: {
    "@type": "Organization",
    name: "INNERA",
    url: "https://innera-app.com",
    logo: "https://innera-app.com/logo-mark.png",
    email: "app.innera@gmail.com",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
