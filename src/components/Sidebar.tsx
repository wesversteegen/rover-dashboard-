"use client";

import { cn } from "@/lib/utils";

interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
  href?: string;
}

interface SidebarProps {
  logo: string;
  navItems: NavItem[];
  userName: string;
  userEmail: string;
  onNavItemClick?: (item: NavItem) => void;
}

export function Sidebar({
  logo,
  navItems,
  userName,
  userEmail,
  onNavItemClick,
}: SidebarProps) {
  return (
    <aside className="flex flex-col w-60 h-full bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-6">
        <span className="material-icons text-primary text-xl">rocket_launch</span>
        <span className="font-primary font-bold text-sm text-sidebar-foreground">
          {logo}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <div className="mb-2">
          <span className="px-3 text-xs font-secondary font-medium text-muted-foreground uppercase tracking-wider">
            Navigation
          </span>
        </div>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => onNavItemClick?.(item)}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-secondary transition-colors",
                  item.active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
              >
                <span className="material-icons text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="text-sm font-secondary font-medium text-sidebar-foreground">
          {userName}
        </div>
        <div className="text-xs font-secondary text-muted-foreground">
          {userEmail}
        </div>
      </div>
    </aside>
  );
}
