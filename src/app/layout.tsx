import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const headline = localFont({src: "./fonts/anton-latin.woff2", variable: "--display", display: "swap"});
const title = "Silence the Limit | WOLFSTRGN";
const description = "Silence the Limit, la línea de ropa WOLFSTRGN. Descubre sus prendas y apúntate al aviso del lanzamiento.";
const campaignPhoto = "https://go.wolfstrgn.com/images/silence-the-limit-social.jpg";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://go.wolfstrgn.com/" },
  icons: {icon: {url:"./images/wolfstrgn-emblema.png", type:"image/png", sizes:"192x192"}, apple:"./images/wolfstrgn-emblema.png"},
  openGraph: {title, description, type:"website", url:"https://go.wolfstrgn.com/", locale:"es_ES", siteName:"WOLFSTRGN",
    images:[{url:campaignPhoto, width:1200, height:630, alt:"El fundador de WOLFSTRGN con la camiseta Silence the Limit"}]},
  twitter: {card:"summary_large_image", title, description, images:[campaignPhoto]},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="es" className={headline.variable}><body>{children}</body></html>;
}
