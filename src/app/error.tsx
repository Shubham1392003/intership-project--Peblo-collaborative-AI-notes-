"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service in production
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(40_15%_95%)] text-foreground p-6">
      <div className="max-w-md w-full bg-background rounded-[32px] p-10 border border-foreground/10 shadow-xl text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        
        <h2 className="text-3xl font-light tracking-tight mb-4">Something went wrong</h2>
        
        <p className="text-foreground/60 text-sm leading-relaxed mb-8">
          We encountered an unexpected error while rendering this page. Our team has been notified.
        </p>

        <button
          onClick={() => reset()}
          className="flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-all hover:-translate-y-0.5"
        >
          <RefreshCw className="w-4 h-4" /> Try Again
        </button>
      </div>
    </div>
  );
}
