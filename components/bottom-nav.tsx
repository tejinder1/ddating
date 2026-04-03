"use client"

import { Heart, Search, SlidersHorizontal, User, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type BottomNavProps = {
  activeTab: string
  onTabChange: (tab: string) => void
}

const navItems = [
  { id: "filters", icon: SlidersHorizontal, label: "Filters" },
  { id: "discover", icon: Search, label: "Discover" },
  { id: "likes", icon: Heart, label: "Likes" },
  { id: "messages", icon: MessageCircle, label: "Messages" },
  { id: "profile", icon: User, label: "Profile" },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="sticky bottom-0 z-20 bg-card/95 backdrop-blur border-t border-border px-2 py-2 safe-area-bottom"
      aria-label="Primary navigation"
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 min-h-11 px-3 py-2 rounded-xl transition-all duration-200",
                isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
            >
              <Icon className={cn("w-5 h-5", isActive && "fill-current")} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
