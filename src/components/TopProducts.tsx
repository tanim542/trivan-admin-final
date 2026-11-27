import { AlertTriangle, ChevronRight, Shirt } from 'lucide-react';
import { products } from '@/data/mockData';
import { Card, SectionHeader, formatTaka } from './ui';

// Product tile palettes echo each garment's real colour.
const tileColors: Record<string, { bg: string; icon: string }> = {
  'Premium White Embroidered Punjabi': { bg: 'bg-stone-100 border border-stone-200', icon: 'text-stone-500' },
  'Classic Black Cotton Punjabi': { bg: 'bg-zinc-800', icon: 'text-zinc-300' },
  'Royal Blue Festive Punjabi': { bg: 'bg-blue-900', icon: 'text-blue-200' },
  'Beige Casual Punjabi': { bg: 'bg-amber-100', icon: 'text-amber-700' },
  'Deep Maroon Silk Punjabi': { bg: 'bg-rose-950', icon: 'text-rose-200' },
  'Emerald Chikan Punjabi': { bg: 'bg-emerald-800', icon: 'text-emerald-200' },
  'Premium Olive Punjabi': { bg: 'bg-[#556B2F]', icon: 'text-lime-100' },
  'Ivory Schiffli Punjabi': { bg: 'bg-[#F4EFE6] border border-stone-200', icon: 'text-stone-400' },
  'Charcoal Slim Fit Punjabi': { bg: 'bg-neutral-700', icon: 'text-neutral-200' },
  'Sage Cotton Blend Punjabi': { bg: 'bg-[#B2AC88]', icon: 'text-stone-100' },
};

export function ProductThumb({ name, size = 'md' }: { name: string; size?: 'md' | 'sm' }) {
  const tile = tileColors[name] ?? { bg: 'bg-surface-light', icon: 'text-muted-light' };
  const box = size === 'sm' ? 'h-12 w-12 rounded-xl' : 'h-14 w-14 rounded-xl';
  const iconCls = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  return (
    <span className={`flex shrink-0 items-center justify-center ${box} ${tile.bg}`}>
      <Shirt className={`${iconCls} ${tile.icon}`} strokeWidth={1.8} />
    </span>
  );
}

export function TopProducts({ onNavigate }: { onNavigate: () => void }) {
  const top = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);
  const maxSold = top[0].sold;

  return (
    <Card className="p-5 sm:p-6">
      <SectionHeader
        title="Top Selling Products"
        subtitle="Your best performers this month."
        action={
          <button
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-200"
          >
            View All Products
            <ChevronRight className="h-4 w-4" />
          </button>
        }
      />
      <div className="mt-5 divide-y divide-line-light dark:divide-line-dark">
        {top.map((p) => {
          const lowStock = p.stock <= 10;
          return (
            <div key={p.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <ProductThumb name={p.name} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-medium text-ink-light dark:text-ink-dark">{p.name}</p>
                  {lowStock && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                      <AlertTriangle className="h-3 w-3" />
                      Low stock
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                  {formatTaka(p.price)} · {p.sold} sold
                </p>
                <div className="mt-2 h-1.5 w-full max-w-44 overflow-hidden rounded-full bg-surface-light dark:bg-surface-dark">
                  <div
                    className="h-full rounded-full bg-brand-700 transition-all duration-500"
                    style={{ width: `${(p.sold / maxSold) * 100}%` }}
                  />
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${lowStock ? 'text-amber-600 dark:text-amber-300' : 'text-ink-light dark:text-ink-dark'}`}>
                  {p.stock}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark">in stock</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
