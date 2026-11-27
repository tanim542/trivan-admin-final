import {
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
  X,
} from 'lucide-react';
import { BRAND } from '@/data/mockData';
import type { Page } from '@/data/types';

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  active,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: {
  active: Page;
  onNavigate: (page: Page) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onCloseMobile}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line-light bg-card-light transition-transform duration-300 dark:border-line-dark dark:bg-card-dark lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 pb-6 pt-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700">
              <ShoppingBag className="h-5 w-5 text-brand-50" strokeWidth={2.2} />
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-tight text-ink-light dark:text-ink-dark">
                {BRAND.name}
              </p>
              <p className="text-xs text-muted-light dark:text-muted-dark">{BRAND.tagline}</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-muted-light transition-colors hover:bg-surface-light hover:text-ink-light dark:hover:bg-surface-dark dark:hover:text-ink-dark lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-4">
          <p className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-700 text-white shadow-card'
                    : 'text-muted-light hover:bg-brand-50 hover:text-brand-700 dark:text-muted-dark dark:hover:bg-brand-900/30 dark:hover:text-brand-200'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 2} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="rounded-xl bg-brand-700 px-4 py-4">
            <p className="text-sm font-semibold text-white">Eid Collection 2027</p>
            <p className="mt-1 text-xs leading-relaxed text-brand-100">
              Plan your festive inventory ahead of the season rush.
            </p>
            <button
              onClick={() => onNavigate('products')}
              className="mt-3 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/25"
            >
              Manage products
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
