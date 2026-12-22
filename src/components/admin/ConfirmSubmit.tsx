"use client";

import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

/** Submit button that asks for confirmation first. Place inside a <form action={...}>. */
export function ConfirmSubmit({
  message,
  children,
  className,
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className={cn(
        "cursor-pointer text-sm font-medium text-danger hover:underline disabled:opacity-60",
        className,
      )}
    >
      {pending ? "Deleting…" : children}
    </button>
  );
}
