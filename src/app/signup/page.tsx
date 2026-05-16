"use client";

import Link from "next/link";
import { Sparkles, ArrowLeft, Loader2, Eye, EyeOff, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const perks = [
  "50 notes free, forever",
  "AI summaries & suggestions",
  "Public note sharing",
  "No credit card required",
];

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed to create account");
      toast.success("Account created!", { description: "You can now sign in to your workspace." });
      router.push("/login");
    } catch (error: any) {
      toast.error("Registration failed", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = (hasError: boolean) => cn(
    "w-full bg-background/70 border rounded-2xl px-4 py-3.5 text-sm outline-none placeholder:text-foreground/30 transition-all duration-200 disabled:opacity-50",
    hasError
      ? "border-red-400/60 focus:border-red-400 focus:ring-4 focus:ring-red-400/10"
      : "border-foreground/10 focus:border-foreground/30 focus:ring-4 focus:ring-foreground/5"
  );

  return (
    <div className="min-h-screen bg-[hsl(42_20%_91%)] flex flex-col lg:flex-row">

      {/* Left panel — value prop */}
      <div className="hidden lg:flex lg:w-[45%] bg-foreground text-background flex-col justify-between p-14">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-foreground" />
          </div>
          <span className="font-semibold text-lg text-background">Peblo</span>
        </Link>

        <div>
          <h2 className="text-4xl font-light tracking-tight leading-snug mb-8 text-background/90">
            A workspace that thinks <em className="italic text-background/55">with</em> you.
          </h2>
          <ul className="space-y-4">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-sm text-background/70">
                <div className="w-5 h-5 rounded-full bg-background/15 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-background" />
                </div>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-background/30 font-light">© 2025 Peblo. All rights reserved.</p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-16 relative">
        <div className="fixed inset-0 pointer-events-none" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(42_20%_94%)_0%,transparent_60%)]" />
        </div>

        <Link href="/" className="lg:hidden absolute top-8 left-8 flex items-center gap-2 text-sm font-medium text-foreground/50 hover:text-foreground transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" /> Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md relative z-10"
        >
          <div className="bg-card rounded-[40px] border border-foreground/8 p-10 shadow-[0_8px_64px_-16px_hsl(240_10%_11%/0.12)]">
            {/* Mobile logo */}
            <div className="flex justify-center mb-10 lg:hidden">
              <div className="w-14 h-14 bg-foreground rounded-full flex items-center justify-center shadow-lg shadow-foreground/20">
                <Sparkles className="w-6 h-6 text-background" />
              </div>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-light tracking-tight mb-2">Create your account</h1>
              <p className="text-sm text-foreground/50 font-light">Free forever. No credit card needed.</p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">Full Name</label>
                <input {...register("name")} type="text" placeholder="Jane Smith" className={inputClass(!!errors.name)} disabled={isLoading} autoComplete="name" />
                {errors.name && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">Email</label>
                <input {...register("email")} type="email" placeholder="you@example.com" className={inputClass(!!errors.email)} disabled={isLoading} autoComplete="email" />
                {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">Password</label>
                <div className="relative">
                  <input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 8 characters"
                    className={cn(inputClass(!!errors.password), "pr-12")}
                    disabled={isLoading}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground/60 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.password.message}</p>}
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full peblo-button h-12 text-sm" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating account...</> : "Create Free Account"}
                </button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-foreground/6 text-center text-sm text-foreground/50 font-light">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-foreground hover:text-foreground/70 transition-colors underline-offset-4 hover:underline">
                Sign in
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
