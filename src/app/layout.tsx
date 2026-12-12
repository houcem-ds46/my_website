import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Houcem — Blog et portfolio",
    template: "%s · Houcem Eddine Chaabane",
  },
  description: "Site personnel et blog de Houcem Eddine Chaabane.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${serif.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
