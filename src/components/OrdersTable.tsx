import { useMemo, useState } from 'react';
import { ChevronRight, Download, Eye, MoreVertical, Printer, Search, X } from 'lucide-react';
import type { Order, OrderStatus } from '@/data/types';
import { Card, SectionHeader, StatusBadge, formatTaka, useClickOutside } from './ui';

const statusFilters: ('All' | OrderStatus)[] = ['All', 'Pending', 'Delivered', 'Cancelled'];

function ActionMenu({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg p-1.5 text-muted-light transition-colors hover:bg-surface-light hover:text-ink-light dark:hover:bg-surface-dark dark:hover:text-ink-dark"
        aria-label={`Actions for order ${order.id}`}
      >
        <MoreVertical className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-xl border border-line-light bg-card-light py-1 shadow-lift dark:border-line-dark dark:bg-card-dark">
          <button
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink-light transition-colors hover:bg-surface-light dark:text-ink-dark dark:hover:bg-surface-dark"
          >
            <Eye className="h-4 w-4" /> View details
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink-light transition-colors hover:bg-surface-light dark:text-ink-dark dark:hover:bg-surface-dark"
          >
            <Printer className="h-4 w-4" /> Print invoice
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink-light transition-colors hover:bg-surface-light dark:text-ink-dark dark:hover:bg-surface-dark"
          >
            <Download className="h-4 w-4" /> Download slip
          </button>
        </div>
      )}
    </div>
  );
}

export function OrdersTable({
  orders,
  search,
  title = 'Recent Orders',
  subtitle = 'Latest transactions across your store.',
  compact = false,
  footerLink,
}: {
  orders: Order[];
  search: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  footerLink?: { label: string; onClick: () => void };
}) {
  const [status, setStatus] = useState<'All' | OrderStatus>('All');
  const [localSearch, setLocalSearch] = useState('');
  const effectiveSearch = compact ? localSearch : search;

  const filtered = useMemo(() => {
    const q = effectiveSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (status !== 'All' && o.status !== status) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        String(o.amount).includes(q)
      );
    });
  }, [orders, status, effectiveSearch]);

  const showSearch = compact;

  return (
    <Card className="overflow-hidden">
      <div className="p-5 sm:p-6">
        <SectionHeader
          title={title}
          subtitle={subtitle}
          action={
            showSearch ? (
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
                <input
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search orders..."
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
            ) : null
          }
        />

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                status === s
                  ? 'bg-brand-700 text-white'
                  : 'bg-surface-light text-muted-light hover:text-ink-light dark:bg-surface-dark dark:text-muted-dark dark:hover:text-ink-dark'
              }`}
            >
              {s}
            </button>
          ))}
          <span className="ml-auto text-xs text-muted-light dark:text-muted-dark">
            {filtered.length} of {orders.length} orders
          </span>
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[880px] text-left text-sm">
          <thead>
            <tr className="border-y border-line-light bg-surface-light text-xs uppercase tracking-wide text-muted-light dark:border-line-dark dark:bg-surface-dark dark:text-muted-dark">
              <th className="px-6 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-6 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-sm text-muted-light dark:text-muted-dark">
                  No orders match your search or filter.
                </td>
              </tr>
            )}
            {filtered.map((o) => (
              <tr
                key={o.id}
                className="border-b border-line-light transition-colors last:border-0 hover:bg-brand-50/40 dark:border-line-dark dark:hover:bg-brand-900/20"
              >
                <td className="whitespace-nowrap px-6 py-4 font-medium text-brand-700 dark:text-brand-300">{o.id}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-light dark:text-ink-dark">{o.customer}</td>
                <td className="max-w-56 truncate px-4 py-4 text-muted-light dark:text-muted-dark">{o.product}</td>
                <td className="whitespace-nowrap px-4 py-4 text-muted-light dark:text-muted-dark">{o.date}</td>
                <td className="whitespace-nowrap px-4 py-4 font-medium text-ink-light dark:text-ink-dark">{formatTaka(o.amount)}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      o.payment === 'Paid'
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                        : 'bg-surface-light text-muted-light dark:bg-surface-dark dark:text-muted-dark'
                    }`}
                  >
                    {o.payment}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end">
                    <ActionMenu order={o} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {footerLink && (
        <div className="border-t border-line-light px-6 py-3 text-center dark:border-line-dark">
          <button
            onClick={footerLink.onClick}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-200"
          >
            {footerLink.label}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </Card>
  );
}
