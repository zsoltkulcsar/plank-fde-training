import type { Metadata } from "next";
import { GeistSans as geistSans } from "geist/font/sans";
import { GeistMono as geistMono } from "geist/font/mono";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "WorkBot", template: "%s | WorkBot" },
  description:
    "Route requests, collect approvals, and track team workflows with WorkBot.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t px-6 py-6 text-sm text-slate-600">
          <span>WorkBot</span>
          <a className="hover:underline" href="/api/health">
            System health
          </a>
        </footer>
      </body>
    </html>
  );
}
