import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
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
      lang = "en"
      className = {`${geistMono.variable} font-mono h-full antialiased`}
    >
      <body className = "min-h-full flex flex-col">
        <MovingBackground />

        <div className = "relative z-10 flex min-h-screen flex-col">
          <div className = "mx-auto grid w-full max-w-6xl flex-1 content-start gap-8 px-6 pt-16 md:grid-cols-[3fr_3fr] md:gap-16 md:-translate-x-46">
            <SiteHeader />
          <div className = "min-w-0">
          {children}
          </div>
          </div>
          <SocialFooter />
        </div>
      </body>
    </html>
  );
}
