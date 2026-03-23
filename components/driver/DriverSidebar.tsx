"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Navigation,
  LogOut,
  PlusCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthSession } from "@/hooks/use-auth-session";
import { authApi } from "@/lib/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { label: "Overview", href: "/driver", icon: LayoutDashboard },
  { label: "My Rides", href: "/driver/rides", icon: Car },
  { label: "Bookings", href: "/driver/bookings", icon: CalendarCheck },
];

interface DriverSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function DriverSidebar({ collapsed, onToggle }: DriverSidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthSession();

  const handleSignOut = async () => {
    await authApi.signOut();
    window.location.href = "/";
  };

  const isActive = (href: string) => {
    if (href === "/driver") return pathname === "/driver";
    return pathname.startsWith(href);
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
          collapsed ? "w-[68px]" : "w-[260px]"
        )}
      >
        {/* Brand */}
        <div className="h-16 flex items-center px-4 gap-3 shrink-0">
          <div className="text-primary shrink-0">
            <Navigation size={22} strokeWidth={2} />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-sidebar-foreground">
                Driver
                <span className="text-primary">Hub</span>
              </span>
              <span className="text-[9px] text-muted-foreground tracking-widest uppercase">
                GariRentNRepair
              </span>
            </div>
          )}
        </div>

        <Separator className="bg-sidebar-border" />

        {/* New Ride CTA */}
        <div className="px-3 pt-4 pb-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/driver/rides/new"
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-semibold transition-all bg-primary text-primary-foreground hover:bg-primary/90",
                  collapsed && "justify-center"
                )}
              >
                <PlusCircle size={17} className="shrink-0" />
                {!collapsed && "List a Ride"}
              </Link>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" sideOffset={8}>
                List a Ride
              </TooltipContent>
            )}
          </Tooltip>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-2 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const linkContent = (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <item.icon
                  size={18}
                  className={cn(
                    "shrink-0",
                    active ? "text-primary" : "text-sidebar-foreground/50"
                  )}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                  <TooltipContent side="right" sideOffset={8}>
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }
            return linkContent;
          })}
        </nav>

        {/* Footer */}
        <div className="px-2 pb-3 space-y-2 shrink-0">
          <Separator className="bg-sidebar-border mb-2" />

          {!collapsed && user && (
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-sidebar-accent/50">
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                  {(user.name?.[0] ?? user.email?.[0] ?? "D").toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium text-sidebar-foreground truncate">
                  {user.name ?? "Driver"}
                </span>
                <span className="text-[10px] text-muted-foreground truncate">
                  {user.email}
                </span>
              </div>
            </div>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={handleSignOut}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors w-full",
                  "text-sidebar-foreground/60 hover:bg-destructive/10 hover:text-destructive"
                )}
              >
                <LogOut size={18} className="shrink-0" />
                {!collapsed && <span>Sign out</span>}
              </button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" sideOffset={8}>
                Sign out
              </TooltipContent>
            )}
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onToggle}
                className="flex items-center justify-center w-full py-2 rounded-lg text-sidebar-foreground/40 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
              >
                {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={8}>
              {collapsed ? "Expand" : "Collapse"}
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  );
}
