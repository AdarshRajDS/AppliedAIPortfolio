import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import SiteChrome from "@/app/components/SiteChrome";
import SmoothScroll from "@/app/components/SmoothScroll";
import "@/app/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-font",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adarsh Raj — Applied AI Engineer and Data Scientist",
  description:
    "Scalable AI systems, data pipelines, RAG, and industrial analytics — Germany.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <SmoothScroll>
          <SiteChrome>{children}</SiteChrome>
        </SmoothScroll>
      </body>
    </html>
  );
}
