"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="py-10">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-[var(--radius-card)] border border-brand-100 bg-brand-50 p-8 md:flex-row md:justify-between">
          <div className="flex items-start gap-4">
            <span className="hidden size-12 items-center justify-center rounded-full bg-surface text-brand-600 shadow-sm sm:flex">
              <Mail className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold">Never Miss a Deal!</h3>
              <p className="mt-1 text-sm text-body">
                Get the best shopping tips, exclusive coupons and latest updates straight to your inbox.
              </p>
            </div>
          </div>

          <div className="flex w-full max-w-md flex-col gap-2 md:w-auto">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setDone(false); }}
                placeholder="Enter your email address"
                className="h-11 w-full rounded-[var(--radius-btn)] border border-line bg-surface px-4 text-sm text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none sm:w-72"
              />
              <Button onClick={() => email.trim() && setDone(true)}>Subscribe</Button>
            </div>
            <p className="text-xs text-muted">
              {done ? "Thanks — you're on the list (demo)." : "No spam, unsubscribe anytime."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
