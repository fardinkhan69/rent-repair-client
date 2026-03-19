import type { Metadata } from "next";
import { Outfit, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GariRentNRepair | Premium Car Rental",
  description: "Experience the ultimate luxury and performance with our premium car rental service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "dark", outfit.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-50 font-sans selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
