import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "EMS NCII TESDA Reviewer | Philippines",
  description: "Comprehensive study and review platform for Emergency Medical Service NCII TESDA standards in the Philippines. Features learning roadmap, study materials, interactive diagrams, practice assessments, and more.",
  keywords: ["EMS", "NCII", "TESDA", "Philippines", "First Aid", "CPR", "Emergency Medical Service", "BLS", "Assessment"],
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
