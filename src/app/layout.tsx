import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const headline = localFont({src: "./fonts/anton-latin.woff2", variable: "--display", display: "swap"});
const title = "WOLFSTRGN | Tu poder tiene un diseño";
const description = "POWER, WATER, ENERGY y OXYGEN. Cuatro diseños de ropa deportiva WOLFSTRGN. ¿Qué te mueve hoy?";
const campaignPhoto = "https://cdn.shopify.com/s/files/1/1063/0404/5398/files/wolfstrgn-owner-premium-20261201-11521507590486.png?v=1796153845";

export const metadata: Metadata = {
  title, description,
  icons: {icon: {url:"./images/wolfstrgn-emblema.png", type:"image/png", sizes:"192x192"}, apple:"./images/wolfstrgn-emblema.png"},
  openGraph: {title, description, type:"website", locale:"es_ES", siteName:"WOLFSTRGN",
    images:[{url:campaignPhoto, alt:"El fundador de WOLFSTRGN con la camiseta Silence the Limit"}]},
  twitter: {card:"summary_large_image", title, description, images:[campaignPhoto]},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="es" className={headline.variable}><body>{children}</body></html>;
}
