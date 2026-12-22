import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { pageTitles } from "./entries";
import MovingBackground from "../components/MovingBackground";
import SocialFooter from "../components/SocialFooter";
import SiteHeader from "../components/SiteHeader";

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "jensen lee",
  description: "my personal portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} font-mono h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MovingBackground />

        <div className="relative z-10 min-h-svh">
          <SocialFooter />
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-y-6 px-6 pt-6 pb-12 md:grid-cols-2 
          md:gap-x-[7%] md:gap-y-0 md:px-10 md:pt-30 md:has-[.home,.guestbook]:grid-rows-[auto_1fr] md:has-[.home]:min-h-[85svh]">
            <SiteHeader titles={pageTitles} />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
