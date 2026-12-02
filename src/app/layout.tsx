import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mbarki Oussema — Computer Science Student | AI & Web Development",
  description:
    "Portfolio of Mbarki Oussema, a third-year Computer Science student at ISI Kef, focused on software development, web development and AI-integrated applications, seeking a PFE opportunity for February–May 2027.",
  keywords: [
    "Mbarki Oussema",
    "ISI Kef",
    "PFE 2027",
    "Computer Science",
    "Software Development",
    "Web Development",
    "AI Applications",
    "TypeScript",
    "React",
    "Python",
    "Django",
    "BankAI",
  ],
  authors: [{ name: "Mbarki Oussema" }],
  openGraph: {
    type: "website",
    title: "Mbarki Oussema — Computer Science Student | AI & Web Development",
    description:
      "Portfolio of Mbarki Oussema, a third-year Computer Science student at ISI Kef, focused on software development, web development and AI-integrated applications, seeking a PFE opportunity for February–May 2027.",
    siteName: "Mbarki Oussema Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-emerald-500/25 selection:text-emerald-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
