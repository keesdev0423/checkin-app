import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Providers } from "@/components/common/Providers";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CheckIn — Control de Acceso Inteligente",
  description: "Sistema de control de asistencia con reconocimiento facial, QR y huella dactilar. Ideal para empresas, colegios y gimnasios.",
  icons: null,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className={`font-sans antialiased h-full bg-transparent ${dmSans.variable}`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
