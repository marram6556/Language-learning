import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";
import { StoreProvider } from "@/context/Store";

export const metadata: Metadata = {
  title: "LinguaOS | آموزشگاه مجازی زبان",
  description: "آموزشگاه مجازی زبان مثل یک سیستم‌عامل جدید: عبری زبان اول؛ مسیر یادگیری، تبدیل PDF آموزشی به درس، فلش‌کارت و آزمون.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}
