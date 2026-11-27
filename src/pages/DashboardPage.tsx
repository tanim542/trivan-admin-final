import { Calendar, ChevronRight, Plus } from 'lucide-react';
import { orders } from '@/data/mockData';
import { OrdersTable } from '@/components/OrdersTable';
import { SalesChart } from '@/components/SalesChart';
import { StatsGrid } from '@/components/StatsGrid';
import { TopProducts } from '@/components/TopProducts';
import { timeOfDay } from '@/components/Topbar';
import { BRAND } from '@/data/mockData';
import type { Page } from '@/data/types';

const today = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function DashboardPage({ onNavigate, dark }: { onNavigate: (p: Page) => void; dark: boolean }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-semibold text-ink-light dark:text-ink-dark sm:text-[28px]">
              {timeOfDay()}, {BRAND.admin}!
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line-light bg-card-light px-3 py-1 text-xs text-muted-light dark:border-line-dark dark:bg-card-dark dark:text-muted-dark">
              <Calendar className="h-3.5 w-3.5" />
              {today}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-muted-light dark:text-muted-dark">
            Here's what's happening with your store today.
          </p>
        </div>
        <button
          onClick={() => onNavigate('products')}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-medium text-white shadow-card transition-colors hover:bg-brand-600"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add New Product
        </button>
      </div>

      <StatsGrid />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <SalesChart dark={dark} />
        </div>
        <div className="xl:col-span-2">
          <TopProducts onNavigate={() => onNavigate('products')} />
        </div>
      </div>

      <OrdersTable
        orders={[...orders].slice(0, 8)}
        search=""
        footerLink={{ label: 'View All Orders', onClick: () => onNavigate('orders') }}
      />
    </div>
  );
}
