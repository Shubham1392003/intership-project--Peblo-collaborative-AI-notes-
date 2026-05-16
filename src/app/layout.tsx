import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import AuthProvider from "@/components/layout/AuthProvider";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Peblo | AI Notes Workspace",
  description: "A modern, collaborative workspace for your AI-powered notes and ideas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={cn(outfit.variable, "h-full bg-background font-sans text-foreground selection:bg-foreground/10")}>
        <AuthProvider>
          {children}
          <Toaster position="bottom-right" toastOptions={{
            style: {
              background: 'hsl(var(--card))',
              color: 'hsl(var(--card-foreground))',
              border: '1px solid hsl(var(--border) / 0.15)',
              borderRadius: 'var(--radius-xl)',
            }
          }} />
        </AuthProvider>
      </body>
    </html>
  );
}
