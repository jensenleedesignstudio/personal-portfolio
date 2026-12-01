import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import MovingBackground from "../components/MovingBackground";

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
      <body className = "min-h-full flex flex-col">
        <MovingBackground />

        <div className = "relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
