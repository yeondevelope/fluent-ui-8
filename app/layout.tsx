import type { Metadata } from "next";
import "./globals.css";
import { FluentProvider } from "./fluent-provider";
import { TopNav } from "./_components/top-nav";

export const metadata: Metadata = {
  title: "Fluent UI 8 + Next.js",
  description: "Next.js app wired up with the Fluent UI v8 design system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <FluentProvider>
          <TopNav />
          <div
            style={{
              maxWidth: 1040,
              width: "100%",
              margin: "0 auto",
              padding: "16px 24px 48px",
            }}
          >
            {children}
          </div>
        </FluentProvider>
      </body>
    </html>
  );
}
