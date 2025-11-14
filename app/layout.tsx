import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/language-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Upepo Network - Community + Collaboration + Career Growth",
  description: "The people layer of the Upepo Ecosystem — uniting learners, creators, professionals, mentors, cloud engineers, startups, and contributors across Africa and beyond.",
  keywords: ["tech community", "cloud computing", "cybersecurity", "devops", "mentorship", "Africa tech", "career growth"],
  authors: [{ name: "Upepo Network" }],
  openGraph: {
    title: "Upepo Network",
    description: "Community + Collaboration + Career Growth",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen pt-16">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
