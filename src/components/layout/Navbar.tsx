"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, LayoutDashboard, FileText, Settings, LogOut, Menu, X, ChevronDown, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

function ProfileAvatar({ name, image }: { name?: string | null; image?: string | null }) {
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  if (image) {
    return <img src={image} alt={name || "User"} className="w-9 h-9 rounded-full object-cover border border-foreground/10" />;
  }
  return (
    <div className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-semibold select-none">
      {initials}
    </div>
  );
}

export default function Navbar() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGetStarted = () => {
    if (status === "authenticated") {
      router.push("/workspace");
    } else {
      router.push("/signup");
    }
  };

  const handleLogout = async () => {
    setDropdownOpen(false);
    await signOut({ callbackUrl: "/" });
  };

  const navLinks = [
    { href: "/manifesto", label: "Manifesto" },
    { href: "/pricing", label: "Pricing" },
  ];

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-50 p-4 md:p-6 transition-all duration-300",
      )}>
        <div className={cn(
          "max-w-7xl mx-auto flex justify-between items-center px-5 py-3 rounded-full border transition-all duration-500",
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-foreground/10 shadow-lg shadow-foreground/5"
            : "bg-background/80 backdrop-blur-md border-foreground/8"
        )}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-background" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Peblo</span>
          </Link>

          {/* Center Nav Links */}
          <div className="hidden md:flex gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground/70 hover:text-foreground transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right: Auth State */}
          <div className="hidden md:flex items-center gap-3">
            {status === "loading" && (
              <div className="w-9 h-9 rounded-full bg-foreground/5 animate-pulse" />
            )}

            {status === "unauthenticated" && (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors px-3 py-2"
                >
                  Log In
                </Link>
                <button
                  onClick={handleGetStarted}
                  className="flex items-center justify-center gap-2 bg-foreground text-background text-sm font-semibold px-5 h-10 rounded-full hover:bg-foreground/90 active:scale-[0.97] transition-all"
                >
                  Get Started
                </button>
              </>
            )}

            {status === "authenticated" && session && (
              <div className="flex items-center gap-3">
                {/* Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 group"
                    aria-label="Profile menu"
                  >
                    <ProfileAvatar name={session.user?.name} image={session.user?.image} />
                    <ChevronDown className={cn(
                      "w-3.5 h-3.5 text-foreground/40 transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )} />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute right-0 mt-3 w-56 bg-background border border-foreground/10 rounded-[20px] shadow-2xl overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-foreground/5">
                          <p className="text-sm font-semibold truncate">{session.user?.name || "User"}</p>
                          <p className="text-xs text-foreground/50 truncate">{session.user?.email}</p>
                        </div>
                        <div className="py-2">
                          {[
                            { href: "/workspace", icon: LayoutDashboard, label: "My Notes" },
                            { href: "/settings", icon: Settings, label: "Settings" },
                          ].map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground transition-colors"
                            >
                              <item.icon className="w-4 h-4 text-foreground/40" />
                              {item.label}
                            </Link>
                          ))}
                        </div>
                        <div className="border-t border-foreground/5 py-2">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600/80 hover:text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-foreground/5 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed top-0 right-0 h-full w-72 bg-background border-l border-foreground/10 z-50 md:hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-foreground/5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-foreground rounded-full flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-background" />
                  </div>
                  <span className="font-semibold">Peblo</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-foreground/5">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium hover:bg-foreground/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="p-6 border-t border-foreground/5 space-y-3">
                {status === "authenticated" && session ? (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <ProfileAvatar name={session.user?.name} image={session.user?.image} />
                      <div>
                        <p className="text-sm font-semibold">{session.user?.name}</p>
                        <p className="text-xs text-foreground/50">{session.user?.email}</p>
                      </div>
                    </div>
                    <Link href="/workspace" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl hover:bg-foreground/5 w-full">
                      <FileText className="w-4 h-4 text-foreground/40" /> My Notes
                    </Link>
                    <Link href="/settings" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl hover:bg-foreground/5 w-full">
                      <Settings className="w-4 h-4 text-foreground/40" /> Settings
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-600 px-4 py-3 rounded-xl hover:bg-red-50 w-full">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="block text-center py-3 text-sm font-medium hover:bg-foreground/5 rounded-full transition-colors">
                      Log In
                    </Link>
                    <button onClick={() => { setMobileOpen(false); handleGetStarted(); }} className="w-full bg-foreground text-background text-sm font-semibold py-3 rounded-full hover:bg-foreground/90 transition-colors">
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
