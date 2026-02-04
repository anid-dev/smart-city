import React from "react"
import { cn } from "@/lib/utils"

type StatusVariant = "success" | "warning" | "error" | "info" | "default"

interface StatusBadgeProps {
  variant?: StatusVariant
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<StatusVariant, string> = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning-foreground",
  error: "bg-destructive/10 text-destructive",
  info: "bg-primary/10 text-primary",
  default: "bg-muted text-muted-foreground",
}

export function StatusBadge({ variant = "default", children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
