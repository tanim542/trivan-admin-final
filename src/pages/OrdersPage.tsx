import { Clock, PackageCheck, ShoppingBag, XCircle } from 'lucide-react';
import { orders } from '@/data/mockData';
import { OrdersTable } from '@/components/OrdersTable';
import { Card } from '@/components/ui';

function SummaryCard({ label, value, icon: Icon, tone }: { label: string; value: string; icon: typeof Clock; tone: string }) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <div>
        <p className="text-sm text-muted-light dark:text-muted-dark">{label}</p>
        <p className="font-display text-xl font-semibold text-ink-light dark:text-ink-dark">{value}</p>
      </div>
    </Card>
  );
}

export function OrdersPage({ search }: { search: string }) {
  const pending = orders.filter((o) => o.status === 'Pending').length;
  const delivered = orders.filter((o) => o.status === 'Delivered').length;
  const cancelled = orders.filter((o) => o.status === 'Cancelled').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <SummaryCard label="All Orders" value={String(orders.length)} icon={ShoppingBag} tone="bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200" />
        <SummaryCard label="Pending" value={String(pending)} icon={Clock} tone="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300" />
        <SummaryCard label="Delivered" value={String(delivered)} icon={PackageCheck} tone="bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200" />
        <SummaryCard label="Cancelled" value={String(cancelled)} icon={XCircle} tone="bg-red-50 text-red-500 dark:bg-red-500/15 dark:text-red-300" />
      </div>
      <OrdersTable
        orders={orders}
        search={search}
        title="All Orders"
        subtitle="Search and filter every order in your store."
        compact
      />
      <p className="text-center text-xs text-muted-light dark:text-muted-dark">
        Order management is read-only in this version — status updates and fulfilment tools are coming next.
      </p>
    </div>
  );
}
