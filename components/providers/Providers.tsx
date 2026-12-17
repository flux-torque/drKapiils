"use client";

import { MotionConfig } from "motion/react";
import { StoreProvider } from "./StoreProvider";
import { DemoToast } from "@/components/ui/DemoToast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        {children}
        <DemoToast />
      </StoreProvider>
    </MotionConfig>
  );
}
