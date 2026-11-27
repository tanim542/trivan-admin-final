import { useMemo, useState } from 'react';
import { Search, Users, X } from 'lucide-react';
import { customers } from '@/data/mockData';
import { Card, formatTaka } from '@/components/ui';

function initials(name: string): string {
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('');
}

const tierStyle: Record<string, string> = {
  Gold: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  Silver: 'bg-surface-light text-muted-light dark:bg-surface-dark dark:text-muted-dark',
  Regular: 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200',
};

export function CustomersPage({ search }: { search: string }) {
  const [localSearch, setLocalSearch] = useState('');
  const effectiveSearch = localSearch || search;

  const filtered = useMemo(() => {
    const q = effectiveSearch.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [effectiveSearch]);

  const totalSpent = customers.reduce((s, c) => s + c.spent, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark">
            <Users className="h-4 w-4" /> Total customers
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink-light dark:text-ink-dark">{customers.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-light dark:text-muted-dark">Lifetime value</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink-light dark:text-ink-dark">{formatTaka(totalSpent)}</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <div>
            <h3 className="text-base font-semibold text-ink-light dark:text-ink-dark">All Customers</h3>
            <p className="mt-0.5 text-sm text-muted-light dark:text-muted-dark">Everyone who shops with your store.</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search customers..."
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
        </div>

        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-y border-line-light bg-surface-light text-xs uppercase tracking-wide text-muted-light dark:border-line-dark dark:bg-surface-dark dark:text-muted-dark">
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Orders</th>
                <th className="px-4 py-3 font-medium">Total Spent</th>
                <th className="px-4 py-3 font-medium">Tier</th>
                <th className="px-6 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-muted-light dark:text-muted-dark">
                    No customers match your search.
                  </td>
                </tr>
              )}
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-line-light transition-colors last:border-0 hover:bg-brand-50/40 dark:border-line-dark dark:hover:bg-brand-900/20"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-semibold text-white">
                        {initials(c.name)}
                      </span>
                      <div>
                        <p className="font-medium text-ink-light dark:text-ink-dark">{c.name}</p>
                        <p className="text-xs text-muted-light dark:text-muted-dark">{c.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-muted-light dark:text-muted-dark">{c.location}</td>
                  <td className="px-4 py-4 text-ink-light dark:text-ink-dark">{c.orders}</td>
                  <td className="whitespace-nowrap px-4 py-4 font-medium text-ink-light dark:text-ink-dark">{formatTaka(c.spent)}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${tierStyle[c.tier]}`}>{c.tier}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-light dark:text-muted-dark">{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
