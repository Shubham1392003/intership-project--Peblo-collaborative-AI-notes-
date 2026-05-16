"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const principles = [
  {
    number: "01",
    title: "Think slowly. Write deliberately.",
    body: "The speed of typing is not the speed of thinking. Peblo gives you the space to slow down, reflect, and articulate what you actually mean — not just what first comes to mind.",
  },
  {
    number: "02",
    title: "AI is a lens, not a crutch.",
    body: "We believe artificial intelligence should sharpen your thinking, not replace it. Our AI surfaces patterns, connects threads, and reveals structure — then steps back so you can decide.",
  },
  {
    number: "03",
    title: "Form follows meaning.",
    body: "Beautiful tools produce beautiful thinking. Every typographic choice, every spacing decision, every interaction in Peblo exists to make the act of writing feel worthy of your ideas.",
  },
  {
    number: "04",
    title: "Ownership without friction.",
    body: "Your notes are yours. No algorithmic feeds, no engagement bait. Just a calm, private space for your most important thinking.",
  },
];

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[hsl(40_15%_95%)] text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-44 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest uppercase text-foreground/40 mb-8">
            Peblo Manifesto
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-[104px] font-light tracking-tight leading-[1.02] max-w-5xl mb-12">
            A note is a <em className="italic text-foreground/50">thought</em>{" "}
            made permanent.
          </motion.h1>
          <motion.div variants={fadeUp} className="w-16 h-px bg-foreground/20 mb-12" />
          <motion.p variants={fadeUp} className="text-xl md:text-2xl font-light text-foreground/65 max-w-2xl leading-relaxed">
            We built Peblo because we believe that writing is the most powerful tool for thinking clearly — and that AI should make you a better thinker, not a faster typist.
          </motion.p>
        </motion.div>
      </section>

      {/* Vision Statement */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-foreground/8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground/30 mb-6">Vision</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight mb-8">
              We imagine a world where every great idea gets the space it deserves.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-lg font-light text-foreground/70 leading-relaxed">
              Most note-taking tools are built for capture — for speed, for breadth, for volume. They treat notes as data to be stored. We disagree. We believe notes are thoughts in motion, deserving of care, context, and creative depth.
            </p>
            <p className="text-lg font-light text-foreground/70 leading-relaxed">
              Peblo was built for the writers, the researchers, the strategists, and the dreamers who understand that the quality of their thinking determines the quality of their work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why We Built This */}
      <section className="py-24 bg-foreground text-background">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-background/40 mb-8">Why We Built This</p>
            <blockquote className="text-4xl md:text-5xl font-light leading-relaxed tracking-tight text-background/90">
              "We were drowning in scattered tabs, broken tools, and AI that summarized without understanding. We wanted something that felt like a{" "}
              <em className="italic text-background/60">collaborator</em>, not a calculator."
            </blockquote>
            <p className="mt-12 text-background/50 font-light">— The Peblo Team</p>
          </motion.div>
        </div>
      </section>

      {/* AI + Human Creativity */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-foreground/8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground/30 mb-6">AI + Human Creativity</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
              The machine learns your patterns. You own the meaning.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 space-y-8 lg:pt-20"
          >
            {[
              { label: "Analyze", desc: "Peblo's AI reads every note — extracting structure, surfacing themes, and identifying gaps you might have missed." },
              { label: "Suggest", desc: "It proposes connections, titles, and action items — but never overwrites your voice or your intent." },
              { label: "Amplify", desc: "When you're ready, it can expand a rough thought into a polished draft, maintaining your tone and reasoning precisely." },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="w-10 h-10 rounded-full border border-foreground/15 flex items-center justify-center shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-foreground/50" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{item.label}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-widest uppercase text-foreground/30 mb-16"
        >
          Our Principles
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/8 border border-foreground/8 rounded-[32px] overflow-hidden">
          {principles.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[hsl(40_15%_95%)] p-10 md:p-14 hover:bg-background transition-colors duration-300 group"
            >
              <p className="text-5xl font-light text-foreground/10 mb-8 group-hover:text-foreground/20 transition-colors">{p.number}</p>
              <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-4 leading-snug">{p.title}</h3>
              <p className="text-foreground/60 font-light leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="rounded-[48px] bg-foreground text-background p-14 md:p-24 text-center flex flex-col items-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-background/40 mb-8">Join Us</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight max-w-2xl leading-tight mb-8">
            Begin the most important conversation you'll ever have — with yourself.
          </h2>
          <p className="text-background/60 font-light text-lg max-w-lg mb-12 leading-relaxed">
            Your best ideas deserve a home that matches their quality. Peblo is that home.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-background text-foreground font-semibold text-sm px-8 h-12 rounded-full hover:bg-background/90 active:scale-[0.97] transition-all"
          >
            Start Writing — It's Free <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
