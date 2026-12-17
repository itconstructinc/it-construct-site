import "./globals.css";
import localFont from "next/font/local";
import ContactBar from "./components/ContactBar";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const brand = localFont({
  src: [
    { path: "./fonts/montserrat-latin-500-normal.woff2", weight: "400 500" },
    { path: "./fonts/montserrat-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/montserrat-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/montserrat-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-brand",
});

export const metadata = {
  title: "IT Construct Inc",
  description:
    "Network engineering, structured cabling, Wi-Fi and security cameras in Seattle and nearby.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={brand.variable}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ContactBar />
      </body>
    </html>
  );
}
