"use client";

import { motion } from "framer-motion";
import { ArrowRight, PenLine, Sparkles, Share2, Layers } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleGetStarted = () => {
    if (status === "authenticated") router.push("/workspace");
    else router.push("/signup");
  };

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: "hsl(42 20% 91%)" }}>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="pt-48 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full border border-foreground/15 text-sm mb-8 font-medium text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Introducing Peblo 1.0
          </span>
          <h1 className="peblo-heading-1 mb-8">
            The canvas for your <br />
            <em className="italic" style={{ color: "hsl(240 10% 11% / 0.55)" }}>AI-augmented</em>{" "}
            thoughts.
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mb-12 leading-relaxed" style={{ color: "hsl(240 10% 11% / 0.62)" }}>
            A collaborative workspace where human creativity meets machine intelligence,
            designed like a modern gallery for your ideas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleGetStarted}
              className="peblo-button text-lg px-8 h-14 gap-2"
            >
              {status === "authenticated" ? "Open Workspace" : "Get Started Free"}{" "}
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link href="/manifesto" className="peblo-button-outline text-lg px-8 h-14">
              Read the Manifesto
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Feature Gallery ──────────────────────────── */}
      <section id="features" className="mt-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Card 1 — Large dark hero card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-8 rounded-[40px] p-10 md:p-14 flex flex-col justify-between min-h-[460px] md:min-h-[520px]"
            style={{
              backgroundColor: "hsl(240 10% 11%)",
              color: "hsl(42 20% 92%)",
            }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-12"
              style={{ backgroundColor: "hsl(42 20% 92% / 0.12)" }}
            >
              <Sparkles className="w-6 h-6" style={{ color: "hsl(42 20% 88%)" }} />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-5" style={{ color: "hsl(42 20% 92%)" }}>
                Intelligent Co-creation.
              </h2>
              <p className="text-lg md:text-xl font-light max-w-md leading-relaxed" style={{ color: "hsl(42 20% 80% / 0.65)" }}>
                Your notes are no longer static. Our AI acts as a creative partner,
                synthesizing, expanding, and connecting your ideas in real-time.
              </p>
            </div>
          </motion.div>

          {/* Card 2 — Warm amber accent card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-4 rounded-[40px] p-10 flex flex-col justify-between min-h-[460px] md:min-h-[520px]"
            style={{
              backgroundColor: "hsl(38 55% 88%)",
              border: "1px solid hsl(38 40% 80%)",
            }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-12"
              style={{ backgroundColor: "hsl(240 10% 11% / 0.1)" }}
            >
              <Share2 className="w-5 h-5" style={{ color: "hsl(240 10% 20%)" }} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight" style={{ color: "hsl(240 10% 14%)" }}>
                Fluid Collaboration
              </h3>
              <p className="font-light leading-relaxed" style={{ color: "hsl(240 10% 25% / 0.75)" }}>
                Invite your team to the canvas. Share cursors, ideas, and context seamlessly.
              </p>
            </div>
          </motion.div>

          {/* Card 3 — Light card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-5 rounded-[40px] p-10 flex flex-col justify-between min-h-[380px]"
            style={{
              backgroundColor: "hsl(40 30% 97%)",
              border: "1px solid hsl(240 10% 11% / 0.08)",
            }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-12"
              style={{ backgroundColor: "hsl(240 10% 11% / 0.07)" }}
            >
              <Layers className="w-5 h-5" style={{ color: "hsl(240 10% 30%)" }} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight" style={{ color: "hsl(240 10% 14%)" }}>
                Spatial Organization
              </h3>
              <p className="font-light leading-relaxed" style={{ color: "hsl(240 10% 11% / 0.55)" }}>
                Break free from linear documents. Organize your thoughts visually on an infinite canvas.
              </p>
            </div>
          </motion.div>

          {/* Card 4 — Editorial mock card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-7 rounded-[40px] p-10 md:p-14 flex flex-col justify-between min-h-[380px]"
            style={{
              backgroundColor: "hsl(42 20% 91%)",
              border: "1px solid hsl(240 10% 11% / 0.12)",
            }}
          >
            <div
              className="flex-1 rounded-[24px] mb-10 overflow-hidden relative"
              style={{ backgroundColor: "hsl(240 10% 11% / 0.05)" }}
            >
              <div
                className="absolute inset-x-8 top-8 bottom-0 rounded-t-[18px] shadow-sm p-6"
                style={{
                  backgroundColor: "hsl(40 30% 97%)",
                  border: "1px solid hsl(240 10% 11% / 0.08)",
                  borderBottom: "none",
                }}
              >
                <div className="rounded-full mb-4" style={{ width: "33%", height: "16px", backgroundColor: "hsl(240 10% 11% / 0.08)" }} />
                <div className="rounded-full mb-3" style={{ width: "100%", height: "12px", backgroundColor: "hsl(240 10% 11% / 0.05)" }} />
                <div className="rounded-full mb-3" style={{ width: "85%", height: "12px", backgroundColor: "hsl(240 10% 11% / 0.05)" }} />
                <div className="rounded-full mb-6" style={{ width: "70%", height: "12px", backgroundColor: "hsl(240 10% 11% / 0.05)" }} />
                <div className="rounded-full" style={{ width: "55%", height: "14px", backgroundColor: "hsl(38 55% 72% / 0.5)" }} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight" style={{ color: "hsl(240 10% 14%)" }}>
                Editorial Typography
              </h3>
              <p className="font-light leading-relaxed" style={{ color: "hsl(240 10% 11% / 0.55)" }}>
                Every note looks like it belongs in a magazine. We obsess over leading,
                tracking, and whitespace so you don't have to.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────── */}
      <section className="mt-16 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75 }}
          className="rounded-[48px] p-16 md:p-24 text-center flex flex-col items-center"
          style={{
            background: "linear-gradient(135deg, hsl(240 12% 13%) 0%, hsl(240 10% 8%) 100%)",
          }}
        >
          {/* Subtle decorative ring */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-8"
            style={{ backgroundColor: "hsl(42 20% 91% / 0.1)", border: "1px solid hsl(42 20% 91% / 0.15)" }}
          >
            <PenLine className="w-7 h-7" style={{ color: "hsl(42 20% 80%)" }} />
          </div>

          <h2 className="text-4xl md:text-5xl font-light tracking-tight max-w-xl leading-snug mb-6" style={{ color: "hsl(42 20% 92%)" }}>
            Ready to elevate your thinking?
          </h2>

          <p className="text-lg font-light max-w-md mb-12 leading-relaxed" style={{ color: "hsl(42 20% 80% / 0.6)" }}>
            Join the creative minds who use Peblo to shape their best ideas.
          </p>

          <button
            onClick={handleGetStarted}
            className="inline-flex items-center justify-center gap-2 rounded-full font-semibold text-base px-9 h-13 transition-all hover:scale-[1.03] active:scale-[0.97]"
            style={{
              backgroundColor: "hsl(42 20% 92%)",
              color: "hsl(240 10% 11%)",
              height: "52px",
              boxShadow: "0 4px 24px hsl(42 20% 50% / 0.15)",
            }}
          >
            {status === "authenticated" ? "Open Workspace" : "Start Creating"}{" "}
            <PenLine className="w-4 h-4" />
          </button>

          {/* Trust line */}
          <p className="mt-8 text-xs font-medium tracking-widest uppercase" style={{ color: "hsl(42 20% 80% / 0.3)" }}>
            Free forever · No credit card required
          </p>
        </motion.div>
      </section>

    </div>
  );
}
