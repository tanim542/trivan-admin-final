import { useState } from 'react';
import { Bell, Menu, Moon, Search, ShoppingBag, Sun } from 'lucide-react';
import { BRAND, notifications as initialNotifications } from '@/data/mockData';
import { useClickOutside } from './ui';

function timeOfDay(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function NotificationIcon({ type }: { type: string }) {
  const cls = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full';
  if (type === 'order') return <span className={`${cls} bg-brand-50 dark:bg-brand-900/40`}><ShoppingBag className="h-4 w-4 text-brand-700 dark:text-brand-200" /></span>;
  if (type === 'stock') return <span className={`${cls} bg-amber-50 dark:bg-amber-500/15`}><Bell className="h-4 w-4 text-amber-600 dark:text-amber-300" /></span>;
  return <span className={`${cls} bg-brand-50 dark:bg-brand-900/40`}><Bell className="h-4 w-4 text-brand-700 dark:text-brand-200" /></span>;
}

export function Topbar({
  pageLabel,
  search,
  onSearch,
  dark,
  onToggleDark,
  onOpenMobileMenu,
  onNavigate,
}: {
  pageLabel: string;
  search: string;
  onSearch: (value: string) => void;
  dark: boolean;
  onToggleDark: () => void;
  onOpenMobileMenu: () => void;
  onNavigate: (page: 'orders' | 'products' | 'customers') => void;
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [items, setItems] = useState(initialNotifications);
  const notifRef = useClickOutside(() => setNotifOpen(false));
  const profileRef = useClickOutside(() => setProfileOpen(false));
  const unreadCount = items.filter((n) => n.unread).length;

  const goToResult = () => {
    // Search results link to the section that holds them; keep the typed query active.
    const q = search.trim().toLowerCase();
    if (!q) return;
    if (q.startsWith('#trv')) onNavigate('orders');
    else onNavigate('products');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line-light bg-surface-light/90 backdrop-blur-md dark:border-line-dark dark:bg-surface-dark/90">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={onOpenMobileMenu}
          className="rounded-xl border border-line-light bg-card-light p-2 text-ink-light transition-colors hover:bg-surface-light dark:border-line-dark dark:bg-card-dark dark:text-ink-dark dark:hover:bg-surface-dark lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="hidden font-display text-xl font-semibold text-ink-light dark:text-ink-dark md:block">
          {pageLabel}
        </h1>

        <div className="relative ml-auto w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search orders, products, customers..."
            className="w-full rounded-xl border border-line-light bg-card-light py-2.5 pl-10 pr-4 text-sm text-ink-light placeholder:text-muted-light focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-line-dark dark:bg-card-dark dark:text-ink-dark dark:placeholder:text-muted-dark"
          />
          {search.trim() && (
            <button
              onClick={goToResult}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-brand-700 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-brand-600"
            >
              Go
            </button>
          )}
        </div>

        <button
          onClick={onToggleDark}
          className="rounded-xl border border-line-light bg-card-light p-2 text-ink-light transition-colors hover:bg-surface-light dark:border-line-dark dark:bg-card-dark dark:text-ink-dark dark:hover:bg-surface-dark"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative rounded-xl border border-line-light bg-card-light p-2 text-ink-light transition-colors hover:bg-surface-light dark:border-line-dark dark:bg-card-dark dark:text-ink-dark dark:hover:bg-surface-dark"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-700 px-1 text-[10px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-line-light bg-card-light shadow-lift dark:border-line-dark dark:bg-card-dark sm:w-96">
              <div className="flex items-center justify-between border-b border-line-light px-4 py-3 dark:border-line-dark">
                <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">Notifications</p>
                {unreadCount > 0 && (
                  <button
                    onClick={() => setItems(items.map((n) => ({ ...n, unread: false })))}
                    className="text-xs font-medium text-brand-700 hover:underline dark:text-brand-300"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {items.map((n) => (
                  <div
                    key={n.id}
                    className={`flex gap-3 border-b border-line-light px-4 py-3 last:border-0 dark:border-line-dark ${
                      n.unread ? 'bg-brand-50/50 dark:bg-brand-900/20' : ''
                    }`}
                  >
                    <NotificationIcon type={n.type} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-light dark:text-ink-dark">{n.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">{n.message}</p>
                      <p className="mt-1 text-[11px] text-muted-light dark:text-muted-dark">{n.time}</p>
                    </div>
                    {n.unread && <span className="ml-auto mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-600" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-3 rounded-xl p-1 pr-2 transition-colors hover:bg-surface-light dark:hover:bg-surface-dark"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-semibold text-white">
              T
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold leading-tight text-ink-light dark:text-ink-dark">
                {BRAND.admin}
              </span>
              <span className="block text-xs text-muted-light dark:text-muted-dark">{BRAND.role}</span>
            </span>
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-line-light bg-card-light py-1.5 shadow-lift dark:border-line-dark dark:bg-card-dark">
              <div className="border-b border-line-light px-4 py-3 dark:border-line-dark">
                <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">{BRAND.admin}</p>
                <p className="text-xs text-muted-light dark:text-muted-dark">tanvir@{BRAND.name.toLowerCase().replace(/\s/g, '')}.com</p>
              </div>
              <button
                onClick={() => setProfileOpen(false)}
                className="block w-full px-4 py-2 text-left text-sm text-ink-light transition-colors hover:bg-surface-light dark:text-ink-dark dark:hover:bg-surface-dark"
              >
                Account settings
              </button>
              <button
                onClick={() => setProfileOpen(false)}
                className="block w-full px-4 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-500/10"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { timeOfDay };
