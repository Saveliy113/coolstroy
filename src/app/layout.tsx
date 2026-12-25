import type { Metadata } from "next";
import { Roboto_Condensed, Golos_Text } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const golosText = Golos_Text({
  variable: "--font-golos-text",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Coolstroy: ремонт квартир и домов в Алматы",
  description:
    "Строительная компания Coolstroy в Алматы: ремонт квартир, домов и коммерческих помещений под ключ, полы, стены, декор, электрика и сантехника.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Coolstroy: ремонт квартир и домов в Алматы",
    description:
      "Ремонт квартир, домов и коммерческих помещений под ключ в Алматы.",
    images: [
      {
        url: "/images/blog-placeholder.webp",
        width: 1200,
        height: 675,
        alt: "Coolstroy — ремонт квартир и домов в Алматы",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coolstroy: ремонт квартир и домов в Алматы",
    description:
      "Ремонт квартир, домов и коммерческих помещений под ключ в Алматы.",
    images: ["/images/blog-placeholder.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${robotoCondensed.variable} ${golosText.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text-1 font-body overflow-x-hidden pb-[76px] sm:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
