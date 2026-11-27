import { useMemo, useState } from 'react';
import { AlertTriangle, Package, Plus, Search, X } from 'lucide-react';
import { products } from '@/data/mockData';
import { ProductThumb } from '@/components/TopProducts';
import { Card, formatTaka } from '@/components/ui';

export function ProductsPage({ search, onAddProduct }: { search: string; onAddProduct: () => void }) {
  const [category, setCategory] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const effectiveSearch = localSearch || search;

  const categories = useMemo(() => ['All', ...new Set(products.map((p) => p.category))], []);
  const filtered = useMemo(() => {
    const q = effectiveSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
    });
  }, [category, effectiveSearch]);

  return (
    <div className="space-y-6">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === c
                    ? 'bg-brand-700 text-white'
                    : 'bg-surface-light text-muted-light hover:text-ink-light dark:bg-surface-dark dark:text-muted-dark dark:hover:text-ink-dark'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
              <input
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-line-light bg-card-light py-2 pl-9 pr-8 text-sm text-ink-light placeholder:text-muted-light focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-line-dark dark:bg-card-dark dark:text-ink-dark dark:placeholder:text-muted-dark"
              />
              {localSearch && (
                <button
                  onClick={() => setLocalSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-light hover:text-ink-light dark:hover:text-ink-dark"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              onClick={onAddProduct}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Add Product
            </button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.length === 0 && (
          <Card className="col-span-full flex flex-col items-center justify-center gap-3 p-14 text-center">
            <Package className="h-10 w-10 text-muted-light dark:text-muted-dark" strokeWidth={1.5} />
            <p className="text-sm text-muted-light dark:text-muted-dark">No products match your search or filter.</p>
          </Card>
        )}
        {filtered.map((p) => {
          const lowStock = p.stock <= 10;
          return (
            <Card key={p.id} className="group p-5 transition-shadow duration-300 hover:shadow-lift">
              <div className="flex items-start gap-4">
                <ProductThumb name={p.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-light dark:text-ink-dark" title={p.name}>
                    {p.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-light dark:text-muted-dark">
                    {p.category} · {p.id}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-brand-700 dark:text-brand-300">
                    {formatTaka(p.price)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line-light pt-4 dark:border-line-dark">
                <div>
                  <p className="text-xs text-muted-light dark:text-muted-dark">Units sold</p>
                  <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">{p.sold}</p>
                </div>
                <div className="text-right">
                  <p className="flex items-center justify-end gap-1 text-xs text-muted-light dark:text-muted-dark">
                    Stock
                    {lowStock && <AlertTriangle className="h-3 w-3 text-amber-500" />}
                  </p>
                  <p className={`text-sm font-semibold ${lowStock ? 'text-amber-600 dark:text-amber-300' : 'text-ink-light dark:text-ink-dark'}`}>
                    {p.stock} pcs
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <p className="text-center text-xs text-muted-light dark:text-muted-dark">
        The catalogue is read-only in this version — adding and editing products is coming next.
      </p>
    </div>
  );
}
