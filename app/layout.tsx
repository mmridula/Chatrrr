import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "DodgerBlue" };

export const metadata: Metadata = {
  title: "Chat App",
  description: "Realtime chat app using NextJS",
  generator: "Next.js",
  manifest: "/manifest.json",
  authors: [{ name: "Marudhara Mridula" }],
  icons: [
    { rel: "apple-touch-icon", url: "icon-192x192.png" },
    { rel: "icon", url: "icon-192x192.png" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
