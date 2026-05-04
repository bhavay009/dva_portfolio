import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Bhavay Goyal | Data Analyst & Full Stack Developer",
  description: "Turning Data into Insights & Ideas into Products. Portfolio of Bhavay Goyal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        <Providers>
          <div className="relative min-h-screen">
            <div className="fixed inset-0 -z-10 bg-grid opacity-[0.03] dark:opacity-[0.05]" />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
