import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { JsonLd } from "./JsonLd";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090a10",
};

export const metadata = {
  title: "امیر محمد رضازاده | توسعه‌دهنده فول‌استک",
  description:
    "پورتفولیوی امیر محمد رضازاده، توسعه‌دهنده فول‌استک؛ نمونه‌کارهای طراحی و توسعه وب با React، Vue و Laravel برای کسب‌وکارها و رویدادها.",
  keywords: [
    "رزومه",
    "توسعه‌دهنده فول‌استک",
    "React",
    "Laravel",
    "Vue",
    "امیر محمد رضازاده",
    "برنامه‌نویس",
    "ارومیه",
  ],
  authors: [{ name: "امیر محمد رضازاده" }],
  creator: "امیر محمد رضازاده",
  robots: { index: true, follow: true },
  openGraph: {
    title: "امیر محمد رضازاده | توسعه‌دهنده فول‌استک",
    description:
      "نمونه‌کارهای طراحی و توسعه وب امیر محمد رضازاده با React، Vue و Laravel.",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "امیر محمد رضازاده",
    description: "توسعه‌دهنده فول‌استک — React، Vue، Laravel",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" data-theme="purple" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="gASVaL159HlTg6frVQwcQ3u4Xsnh8g_sLBTtKMCr6Fc" />
      </head>
      <body className={`${vazirmatn.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          رفتن به محتوای اصلی
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
