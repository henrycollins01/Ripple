import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { WalletProvider } from "@/lib/useWallet";
import { SiteNav } from "@/components/SiteNav";

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "RIPPLE — A living archive of contested memory",
  description:
    "A decentralized legacy preservation protocol where evidence, memory, contradiction, and consensus form a public inscription of how a person should be remembered.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-abyss text-bone">
        <WalletProvider>
          <SiteNav />
          <main className="relative z-10 flex-1 pt-[88px]">{children}</main>
        </WalletProvider>
      </body>
    </html>
  );
}
