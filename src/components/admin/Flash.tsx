/** One-line success/info banner driven by ?saved=1 / ?deleted=1 / ?denied=1 query params. */
export function Flash({ params }: { params: Record<string, string | string[] | undefined> }) {
  let message: string | null = null;
  let tone: "ok" | "warn" = "ok";
  if (params.saved) message = "Saved.";
  else if (params.deleted) message = "Deleted.";
  else if (params.denied) {
    message = "Only admins can open that page.";
    tone = "warn";
  }
  if (!message) return null;
  return (
    <p
      role="status"
      className={
        tone === "ok"
          ? "mb-6 rounded-[var(--radius-btn)] bg-verified-bg px-4 py-3 text-sm font-medium text-verified"
          : "mb-6 rounded-[var(--radius-btn)] bg-warning-bg px-4 py-3 text-sm font-medium text-warning"
      }
    >
      {message}
    </p>
  );
}
