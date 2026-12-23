import type { Metadata } from "next";
import { Be_Vietnam_Pro, Rajdhani } from "next/font/google";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { ChampionDetailModal } from "@/components/champion/ChampionDetailModal";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LQ Tactics — Cẩm nang chiến thuật Liên Quân Mobile",
  description:
    "Tier list meta, công cụ Draft Simulator ban/pick, lối chơi theo 5 vị trí, trang bị và phù hiệu Liên Quân Mobile (Arena of Valor).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`dark ${beVietnamPro.variable} ${rajdhani.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-[#0F1420] text-slate-100 antialiased">
        <TooltipProvider delay={150}>
          <Header />
          <div className="flex flex-1">
            <Sidebar />
            <main className="min-w-0 flex-1">
              <div className="mx-auto max-w-[1280px] p-4 sm:p-6">
                {children}
              </div>
            </main>
          </div>
          <Footer />
          <ChampionDetailModal />
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1A1F2E",
                border: "1px solid #2A3145",
                color: "#F1F5F9",
              },
            }}
          />
        </TooltipProvider>
      </body>
    </html>
  );
}
