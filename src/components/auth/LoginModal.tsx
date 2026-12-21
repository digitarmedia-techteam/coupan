"use client";

import { useEffect, useState } from "react";
import { Mail, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GoogleIcon, AppleIcon } from "@/components/common/BrandIcons";
import { LogoMark } from "@/components/common/Logo";
import { SITE_NAME } from "@/lib/site";

export function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [contact, setContact] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);

  // Close on Escape + lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  // Mock handler — no backend yet.
  const requestOtp = () => {
    if (!contact.trim()) return;
    setOtpRequested(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-title"
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow-modal)] md:grid-cols-2">
        {/* Left brand panel */}
        <div className="hidden flex-col justify-between bg-brand-600 p-8 text-white md:flex">
          <div className="inline-flex w-fit items-center rounded-xl bg-surface px-4 py-2.5 shadow-sm">
            <LogoMark className="h-14" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Welcome Back!</h3>
            <p className="mt-3 max-w-xs text-sm text-brand-100">
              Login to access your saved coupons, wishlist and exclusive deals.
            </p>
          </div>
          <div className="flex items-end gap-3 pt-8 opacity-90" aria-hidden>
            <div className="h-24 flex-1 rounded-xl bg-white/15" />
            <div className="h-16 w-10 rounded-lg bg-white/20" />
            <div className="h-20 w-10 rounded-lg bg-white/10" />
          </div>
        </div>

        {/* Right form panel */}
        <div className="relative p-8 sm:p-10">
          <button
            onClick={onClose}
            aria-label="Close login"
            className="absolute right-5 top-5 rounded-full p-1 text-muted hover:bg-canvas hover:text-ink"
          >
            <X className="size-5" />
          </button>

          <h2 id="login-title" className="text-2xl font-bold">Login to your account</h2>
          <p className="mt-1 text-sm text-body">Enter your email or mobile number to continue</p>

          <div className="mt-6">
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted" />
              <input
                value={contact}
                onChange={(e) => { setContact(e.target.value); setOtpRequested(false); }}
                placeholder="Enter Email / Mobile Number"
                className="h-12 w-full rounded-[var(--radius-btn)] border border-line bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none"
              />
            </div>

            <Button className="mt-4 w-full bg-brand-700 hover:bg-brand-800" size="lg" onClick={requestOtp}>
              Request OTP
            </Button>

            {otpRequested && (
              <p className="mt-3 rounded-lg bg-verified-bg px-3 py-2 text-center text-xs font-medium text-verified">
                OTP sent to {contact} (demo — backend not connected yet)
              </p>
            )}

            <p className="mt-4 text-center text-xs text-muted">
              By continuing, you agree to {SITE_NAME}&rsquo;s{" "}
              <a href="#" className="text-brand-600 hover:underline">Terms of Use</a> and{" "}
              <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
            </p>

            <div className="my-6 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 bg-line" /> or continue with <span className="h-px flex-1 bg-line" />
            </div>

            <div className="space-y-3">
              <button className="flex h-12 w-full items-center justify-center gap-3 rounded-[var(--radius-btn)] border border-line text-sm font-semibold text-ink hover:bg-canvas">
                <GoogleIcon className="size-5" /> Continue with Google
              </button>
              <button className="flex h-12 w-full items-center justify-center gap-3 rounded-[var(--radius-btn)] border border-line text-sm font-semibold text-ink hover:bg-canvas">
                <AppleIcon className="size-5" /> Continue with Apple
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-body">
              New to {SITE_NAME}? <a href="#" className="font-semibold text-brand-600 hover:underline">Create an account</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
