import { Loader2 } from "lucide-react";

export default function LoadingBoundary() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[hsl(40_15%_95%)] text-foreground">
      <Loader2 className="w-10 h-10 animate-spin text-foreground/40 mb-6" />
      <h2 className="text-xl font-light tracking-widest uppercase text-foreground/50">
        Loading Peblo
      </h2>
    </div>
  );
}
