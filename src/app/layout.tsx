import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balaji Gunasekaran — Full Stack Developer",
  description:
    "Full Stack Developer specializing in React, Next.js, Laravel, and Node.js. Available for work.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Laravel", "Balaji Gunasekaran"],
  authors: [{ name: "Balaji Gunasekaran" }],
  icons: {
    icon: "/favicon-32x32.png",
    shortcut: "/favicon-32x32.png",
    apple: "/favicon-32x32.png",
  },
  openGraph: {
    title: "Balaji Gunasekaran — Full Stack Developer",
    description: "Full Stack Developer available for work.",
    type: "website",
    images: ["/bala-avatar.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
