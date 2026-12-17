import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement> & { delay?: number; y?: number; as?: "div" | "li" };

/**
 * Static wrapper. Scroll-triggered fade-ups were removed because they read as lag on
 * phones during fast scrolling; content now renders immediately. `delay`/`y` are kept
 * so existing call sites need no changes.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Reveal({ delay, y, as = "div", children, ...rest }: Props) {
  const Comp = as;
  return <Comp {...rest}>{children}</Comp>;
}
