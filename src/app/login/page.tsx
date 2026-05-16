"use client";

import Link from "next/link";
import { Sparkles, ArrowLeft, Loader2, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("from") || "/workspace";
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsLoading(true);
      const res = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
        callbackUrl,
      });
      if (res?.error) {
        throw new Error(res.error === "CredentialsSignin" ? "Invalid email or password" : res.error);
      }
      toast.success("Welcome back", { description: "Successfully signed in to your workspace." });
      router.push(callbackUrl);
      router.refresh();
    } catch (error: any) {
      toast.error("Authentication failed", { description: error.message });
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
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label className="block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">Email</label>
        <input
          {...register("email")}
          type="email"
          placeholder="you@example.com"
          className={inputClass(!!errors.email)}
          disabled={isLoading}
          autoComplete="email"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">Password</label>
        <div className="relative">
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className={cn(inputClass(!!errors.password), "pr-12")}
            disabled={isLoading}
            autoComplete="current-password"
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
        <button
          type="submit"
          className="w-full peblo-button h-12 text-sm"
          disabled={isLoading}
        >
          {isLoading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</>
          ) : "Sign In"}
        </button>
      </div>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[hsl(42_20%_91%)] flex flex-col items-center justify-center p-6">

      {/* Subtle background texture */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(42_20%_94%)_0%,transparent_70%)]" />
      </div>

      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-sm font-medium text-foreground/50 hover:text-foreground transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" /> Back
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Card */}
        <div className="bg-card rounded-[40px] border border-foreground/8 p-10 shadow-[0_8px_64px_-16px_hsl(240_10%_11%/0.12)]">
          {/* Logo */}
          <div className="flex justify-center mb-10">
            <div className="w-14 h-14 bg-foreground rounded-full flex items-center justify-center shadow-lg shadow-foreground/20">
              <Sparkles className="w-6 h-6 text-background" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-light tracking-tight mb-2">Welcome back</h1>
            <p className="text-sm text-foreground/50 font-light">Sign in to your Peblo workspace.</p>
          </div>

          <Suspense fallback={
            <div className="flex justify-center p-8">
              <Loader2 className="w-5 h-5 animate-spin text-foreground/30" />
            </div>
          }>
            <LoginForm />
          </Suspense>

          <div className="mt-8 pt-6 border-t border-foreground/6 text-center text-sm text-foreground/50 font-light">
            No account yet?{" "}
            <Link href="/signup" className="font-semibold text-foreground hover:text-foreground/70 transition-colors underline-offset-4 hover:underline">
              Create one free
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
