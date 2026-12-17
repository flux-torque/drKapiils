export function Wordmark({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "ivory" }) {
  return (
    <span
      className={`font-serif leading-none tracking-[-0.02em] ${tone === "ivory" ? "text-ivory" : "text-ink"} ${className}`}
    >
      Dr. Kapiil&rsquo;s
    </span>
  );
}
