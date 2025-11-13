"use client";

import Link from "next/link";
import {
  BookOpen,
  Home,
  LogOut,
  Trophy,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { userProfile } from "@/lib/mock-data";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/learn", icon: BookOpen, label: "Learn" },
  { href: "/challenges", icon: Trophy, label: "Challenges" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background items-center mb-20">
        <div className="w-full max-w-5xl">
          {children}
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-sm border-t z-50">
          <nav className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
            {navItems.map(item => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "inline-flex flex-col items-center justify-center px-5 hover:bg-accent group transition-colors",
                  pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon className="w-5 h-5 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
            ))}
          </nav>
      </footer>
    </div>
  );
}
