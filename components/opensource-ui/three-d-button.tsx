// Adapted from Opensource UI (https://opensourceui.in/components/3d-button), MIT.
// Changes: site colors, two variants, and asChild so links can use it.

import type { ComponentPropsWithoutRef } from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

type ThreeDButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "solid" | "soft"
  asChild?: boolean
}

const BEVEL =
  "shadow-[0_1px_1px_rgba(0,0,0,0.1),0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.35),inset_0_-2px_4px_rgba(0,0,0,0.1)] active:shadow-[0_1px_1px_rgba(0,0,0,0.05),inset_0_2px_4px_rgba(0,0,0,0.14)]"

const VARIANT = {
  solid: "bg-service text-service-ink hover:brightness-105",
  soft: "bg-paper text-ink hover:bg-route",
}

export function ThreeDButton({ className, variant = "solid", asChild = false, ...props }: ThreeDButtonProps) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      {...(asChild ? {} : { type: "button" as const })}
      data-slot="3d-button"
      className={cn(
        "focus-ring inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 rounded-lg px-5 text-center font-medium",
        "transition-[background-color,box-shadow,filter] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]",
        BEVEL,
        VARIANT[variant],
        className,
      )}
      {...props}
    />
  )
}
