"use client";

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { LayoutDashboard, ListChecks, Users, ScanLine, MessageSquareWarning, Settings, X, Monitor, LogOut } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Logo } from './Logo';
import { useAuth } from '@/hooks/use-auth';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function AdminSidebar({ onLinkClick, unreadReportsCount = 0 }: { onLinkClick?: () => void, unreadReportsCount?: number }) {
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const activeView = searchParams.get('view') || 'dashboard';

  const navItems = [
    { href: 'dashboard',   label: t('dashboard'),                icon: LayoutDashboard,       roles: ['admin','supervisor'] },
    { href: 'attendance',  label: t('attendance_records'),       icon: ListChecks,             roles: ['admin','supervisor'] },
    { href: 'users',       label: t('registered_users_sidebar'), icon: Users,                  roles: ['admin','supervisor'] },
    { href: 'reports',     label: t('reports_title'),            icon: MessageSquareWarning,   roles: ['admin'], notificationCount: unreadReportsCount },
    { href: 'scan',        label: t('scan_qr'),                  icon: ScanLine,               roles: ['admin'] },
    { href: 'settings',    label: t('settings'),                 icon: Settings,               roles: ['admin'] },
  ];

  const visibleItems = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className="w-full flex-shrink-0 h-full flex flex-col"
           style={{ background: 'hsl(228,28%,7%)', borderRight: '1px solid hsl(228,18%,15%)' }}>

      {/* Logo */}
      <div className="flex items-center h-16 px-5 border-b justify-between"
           style={{ borderColor: 'hsl(228,18%,15%)' }}>
        <Link href="/admin" onClick={onLinkClick}>
          <Logo size="sm" />
        </Link>
        {onLinkClick && (
          <Button variant="ghost" size="icon" onClick={onLinkClick} className="md:hidden text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-0.5 p-3 overflow-y-auto custom-scrollbar">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/50 px-3 py-2 mt-1">
          Navegación
        </p>
        {visibleItems.map((item) => {
          const isActive = activeView === item.href;
          return (
            <Link href={`/admin?view=${item.href}`} key={item.href} onClick={onLinkClick}>
              <div className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer",
                isActive
                  ? "bg-primary/10 text-primary border-l-2 border-primary pl-[10px]"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}>
                <item.icon className={cn("h-4.5 w-4.5 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground")}
                            style={{ width: '18px', height: '18px' }} />
                <span className="flex-1">{item.label}</span>
                {item.notificationCount && item.notificationCount > 0 && (
                  <Badge className="h-5 min-w-5 text-[10px] bg-destructive text-white font-bold rounded-full border-none px-1.5 animate-pulse">
                    {item.notificationCount}
                  </Badge>
                )}
              </div>
            </Link>
          );
        })}

        <div className="mt-4 mb-2 px-3">
          <div className="h-px" style={{ background: 'hsl(228,18%,15%)' }} />
        </div>

        <Link href="/terminal" target="_blank" onClick={onLinkClick}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
            <Monitor style={{ width: '18px', height: '18px' }} className="text-primary/70" />
            <span>Terminal de escaneo</span>
            <span className="ml-auto text-[10px] text-muted-foreground/40">↗</span>
          </div>
        </Link>
      </nav>

      {/* User info */}
      {user && (
        <div className="p-3 border-t" style={{ borderColor: 'hsl(228,18%,15%)' }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-primary">
                {user.fullName?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">{user.fullName}</p>
              <p className="text-[10px] text-muted-foreground capitalize">{user.role}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={logout}
                    className="w-7 h-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all rounded-lg flex-shrink-0">
              <LogOut style={{ width: '14px', height: '14px' }} />
            </Button>
          </div>
        </div>
      )}
    </aside>
  );
}
