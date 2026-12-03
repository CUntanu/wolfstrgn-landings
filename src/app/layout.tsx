import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const headline = localFont({src: "./fonts/anton-latin.woff2", variable: "--display", display: "swap"});
export const metadata: Metadata = {
  title: "WOLFSTRGN presenta | Tu aura no se explica. Se expresa.",
  description: "Siente tu energía. Protégela. Expresa tu aura. Sigue el prelanzamiento de WOLFSTRGN.",
  icons: {icon: "./images/logo-wolf.png"},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="es" className={headline.variable}><body>{children}</body></html>;
}
