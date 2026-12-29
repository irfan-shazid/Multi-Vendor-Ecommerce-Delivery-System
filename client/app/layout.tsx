import type { Metadata } from "next";
import { Providers } from "./providers";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import "./globals.css";
import { Geist, Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Green Mart — Your Fresh Grocery Delivery",
    template: "%s | Green Mart",
  },
  description:
    "Green Mart is your ultimate grocery delivery service connecting you with fresh produce and essentials. Shop fresh, eat healthy, deliver fast.",
  keywords: [
    "grocery",
    "delivery",
    "fresh produce",
    "green mart",
    "online grocery",
    "supermarket",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", geist.variable, display.variable)}
    >
      <body className="min-h-screen bg-background antialiased">
        <Providers>
          <Navbar />
          <main className="min-h-screen pt-16">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

