"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { LogOut, Menu, Bell } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAuth } from "@/hooks/use-auth";
import { AdminSidebar } from "./AdminSidebar";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Badge } from "@/components/ui/badge";

export function Header({ unreadReportsCount = 0 }: { unreadReportsCount?: number }) {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const { user: loggedInUser, logout: handleLogout } = useAuth();
  const { t } = useLanguage();
  const isAdminOrSupervisor = loggedInUser?.role === 'admin' || loggedInUser?.role === 'supervisor';

  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-xl"
            style={{ background: 'hsla(228,25%,8%,0.85)', borderColor: 'hsl(228,18%,15%)' }}>
      <div className="flex h-15 items-center justify-between px-4 sm:px-6" style={{ height: '60px' }}>

        <div className="flex items-center gap-3">
          {isAdminOrSupervisor && (
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/5">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0 border-none">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menú de navegación</SheetTitle>
                  <SheetDescription>Navegación del panel de administración</SheetDescription>
                </SheetHeader>
                <AdminSidebar onLinkClick={() => setSheetOpen(false)} unreadReportsCount={unreadReportsCount} />
              </SheetContent>
            </Sheet>
          )}
          <Link href={loggedInUser ? "/admin" : "/login"} className="transition-opacity hover:opacity-80">
            <Logo size="sm" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {loggedInUser && (
            <>
              {unreadReportsCount > 0 && (
                <div className="relative">
                  <Button variant="ghost" size="icon" className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/5 relative">
                    <Bell className="h-4 w-4" />
                    <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 text-[9px] bg-destructive text-white font-bold rounded-full border-none px-1 animate-pulse">
                      {unreadReportsCount}
                    </Badge>
                  </Button>
                </div>
              )}
              <div className="flex items-center gap-2.5 pl-2 border-l" style={{ borderColor: 'hsl(228,18%,18%)' }}>
                <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-[11px] font-bold text-primary">
                    {loggedInUser.fullName?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <span className="hidden sm:block text-xs font-medium text-muted-foreground">{loggedInUser.fullName}</span>
                <Button variant="ghost" size="icon"
                        onClick={handleLogout}
                        className="w-8 h-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all rounded-lg">
                  <LogOut className="h-3.5 w-3.5" />
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
