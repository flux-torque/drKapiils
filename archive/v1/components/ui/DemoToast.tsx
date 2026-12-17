"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info } from "lucide-react";

const EVENT = "demo-toast";

/** Show the demo toast from anywhere (client side). */
export function showDemoToast() {
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Demo mode: only the landing page exists. Internal links to any other page
 * are intercepted and a toast is shown instead of navigating.
 * Same-page anchors (e.g. #collections) and links to "/" still work.
 */
export function DemoToast() {
  const [open, setOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const show = () => {
      setOpen(true);
      setTick((t) => t + 1);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(false), 2800);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === "/") return; // home + same-page anchors are real
      e.preventDefault();
      e.stopPropagation(); // keep Next's <Link> from navigating
      show();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener(EVENT, show);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(EVENT, show);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {open && (
          <motion.div
            key={tick}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-olive-dark px-5 py-3 text-[14.5px] text-ivory shadow-[0_18px_40px_-16px_rgb(37_34_29/0.55)]"
          >
            <Info size={18} strokeWidth={1.7} aria-hidden className="shrink-0" />
            <span>
              <strong className="font-semibold">Demo website</strong> — this page is coming soon.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
