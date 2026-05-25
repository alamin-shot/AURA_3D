import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import Providers from "@/components/providers";
import MainLayout from "@/components/layout/main-layout";
import ScrollProgress from "@/components/ui/scroll-progress";
import Preloader from "@/components/preloader";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aura-audio.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full bg-[var(--bg)] text-[var(--text-primary)] font-body flex flex-col">
        <Providers>
          <Preloader />
          <ScrollProgress />
          <MainLayout>{children}</MainLayout>
        </Providers>
      </body>
    </html>
  );
}