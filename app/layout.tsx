import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppHeader } from "@/components/AppHeader";

const inter = Inter({ subsets: ["latin"] });

const description =
  "Ramiro Bergoglio — software engineer writing about code, math and experiments.";

export const metadata: Metadata = {
  title: {
    default: "Ramiro Bergoglio",
    template: "%s · Ramiro Bergoglio",
  },
  description,
  metadataBase: new URL("https://www.ramirobergoglio.dev"),
  openGraph: {
    title: "Ramiro Bergoglio",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-dvh antialiased`}>
        <div className="mx-auto grid min-h-dvh w-full max-w-6xl grid-rows-[auto_1fr] px-5 md:grid-cols-[200px_1fr] md:grid-rows-1 md:gap-x-12 md:px-10 lg:grid-cols-[240px_1fr]">
          <AppHeader />
          <main className="min-w-0 pb-20 md:pt-20">{children}</main>
        </div>
      </body>
    </html>
  );
}
