import { type LucideIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  className?: string
}

export function FeatureCard({ icon: Icon, title, description, href, className }: FeatureCardProps) {
  return (
    <Link href={href} className="block group">
      <div
        className={cn(
          "relative p-6 bg-card rounded-xl border border-border shadow-sm transition-all duration-200",
          "hover:shadow-md hover:border-primary/20 hover:-translate-y-0.5",
          className
        )}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
