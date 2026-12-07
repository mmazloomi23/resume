import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono, Vazirmatn } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-fa",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Majid Mazloumi | Engineering Training Supervisor & Applied AI Specialist",
  description:
    "Personal portfolio of Majid Mazloumi — Supervisor of Electrical & Mechanical Training and AI Group Member at the National Iranian Drilling Company (NIDC), Ph.D. Candidate in Mechanical Engineering, building RAG, NLP, and industrial competency systems.",
  keywords: [
    "Majid Mazloumi",
    "مجید مظلومی",
    "NIDC",
    "National Iranian Drilling Company",
    "RAG",
    "LangChain",
    "NLP",
    "Mechanical Engineering",
    "IADC-KSA",
    "Well Control AI",
  ],
  openGraph: {
    title: "Majid Mazloumi | Engineering Training Supervisor & Applied AI Specialist",
    description:
      "20+ years of drilling & mechanical training leadership at NIOC/NIDC combined with applied RAG, LLM, NLP, and neural fault diagnosis.",
    type: "website",
    locale: "en_US",
    alternateLocale: "fa_IR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${vazirmatn.variable}`}
    >
      <body className="font-sans antialiased selection:bg-accent/20 selection:text-ink">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
