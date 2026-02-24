import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monnaie S.A. | Peintures Industrielles & Revêtements Spéciaux",
  description:
    "Depuis 1884, Monnaie S.A. est spécialisée en peintures industrielles, traitement anticorrosion, revêtements spéciaux et travaux en grandes hauteurs. Belgique & France.",
  keywords: [
    "peinture industrielle",
    "anticorrosion",
    "revêtements spéciaux",
    "grandes hauteurs",
    "Belgique",
    "Monnaie SA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
