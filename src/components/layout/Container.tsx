import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "shell";
  className?: string;
}

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4",
        size === "shell" ? "max-w-[1360px]" : "max-w-[1120px] sm:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
