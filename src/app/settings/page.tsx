"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { User, Lock, LogOut, Save, Loader2, AlertCircle, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/settings/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) throw new Error("Failed to update profile");
      await update({ name: name.trim() });
      toast.success("Profile updated successfully");
    } catch (e) {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setSavingPw(true);
    try {
      const res = await fetch("/api/settings/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to update password");
      }
      toast.success("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (e: any) {
      toast.error(e.message || "Failed to update password");
    } finally {
      setSavingPw(false);
    }
  };

  const initials = session?.user?.name
    ? session.user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const cardClass = "bg-background rounded-[32px] border border-foreground/8 p-8 md:p-10";
  const inputClass = "w-full px-4 py-3 bg-background border border-foreground/10 rounded-xl text-sm outline-none focus:border-foreground/30 focus:ring-4 focus:ring-foreground/5 transition-all placeholder:text-foreground/30";
  const labelClass = "block text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2";

  return (
    <div className="min-h-screen bg-[hsl(40_15%_95%)] text-foreground">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <h1 className="text-4xl font-light tracking-tight mb-2">Settings</h1>
          <p className="text-foreground/50 font-light mb-12">Manage your account and preferences.</p>

          {/* Profile Card */}
          <div className={cn(cardClass, "mb-6")}>
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center text-xl font-semibold">
                {initials}
              </div>
              <div>
                <p className="font-semibold text-lg">{session?.user?.name || "User"}</p>
                <p className="text-sm text-foreground/50">{session?.user?.email}</p>
              </div>
            </div>

            <form onSubmit={handleSaveName}>
              <div className="flex items-center gap-2 mb-6">
                <User className="w-4 h-4 text-foreground/40" />
                <h2 className="font-semibold text-sm">Profile Information</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    value={session?.user?.email || ""}
                    disabled
                    className={cn(inputClass, "opacity-50 cursor-not-allowed bg-foreground/3")}
                  />
                  <p className="text-xs text-foreground/35 mt-1.5 ml-1">Email cannot be changed.</p>
                </div>
              </div>
              <button
                type="submit"
                disabled={saving || !name.trim()}
                className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-foreground text-background text-sm font-semibold rounded-full hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </form>
          </div>

          {/* Password Card */}
          <div className={cn(cardClass, "mb-6")}>
            <form onSubmit={handleChangePassword}>
              <div className="flex items-center gap-2 mb-6">
                <Lock className="w-4 h-4 text-foreground/40" />
                <h2 className="font-semibold text-sm">Change Password</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Current Password</label>
                  <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className={inputClass} placeholder="••••••••" />
                </div>
                <div>
                  <label className={labelClass}>New Password</label>
                  <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputClass} placeholder="Min. 8 characters" />
                </div>
                <div>
                  <label className={labelClass}>Confirm New Password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} placeholder="Re-enter new password" />
                </div>
              </div>
              <button
                type="submit"
                disabled={savingPw || !currentPassword || !newPassword || !confirmPassword}
                className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-foreground text-background text-sm font-semibold rounded-full hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {savingPw ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                Update Password
              </button>
            </form>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 border border-red-100 rounded-[32px] p-8 md:p-10">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <h2 className="font-semibold text-sm text-red-700">Danger Zone</h2>
            </div>
            <p className="text-sm text-red-600/70 mb-6 font-light">Actions here are permanent and cannot be undone.</p>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 px-6 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-full hover:bg-red-700 transition-all"
            >
              <LogOut className="w-4 h-4" /> Sign Out of All Devices
            </button>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
