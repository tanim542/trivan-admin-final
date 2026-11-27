import { Clock, ShoppingBag, ShoppingCart, Users, type LucideIcon } from 'lucide-react';
import { Card } from './ui';

interface StatDef {
  title: string;
  value: string;
  icon: LucideIcon;
  change?: string;
  changePositive?: boolean;
  compare?: string;
  attention?: boolean;
}

const stats: StatDef[] = [
  { title: "Today's Sales", value: '৳18,450', icon: ShoppingBag, change: '+12.5%', changePositive: true, compare: 'vs yesterday' },
  { title: 'Total Orders', value: '128', icon: ShoppingCart, change: '+8.2%', changePositive: true, compare: 'vs last week' },
  { title: 'New Customers', value: '24', icon: Users, change: '+15.3%', changePositive: true, compare: 'vs last week' },
  { title: 'Pending Orders', value: '12', icon: Clock, attention: true, compare: 'Needs attention' },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <Card
            key={s.title}
            className="group p-5 transition-shadow duration-300 hover:shadow-lift"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark">{s.title}</p>
                <p className="mt-2 font-display text-[26px] font-semibold leading-none text-ink-light dark:text-ink-dark">
                  {s.value}
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white dark:bg-brand-900/40 dark:text-brand-200 dark:group-hover:bg-brand-700 dark:group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              {s.change && (
                <span
                  className={`rounded-full px-2 py-0.5 font-medium ${
                    s.changePositive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                      : 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300'
                  }`}
                >
                  {s.change}
                </span>
              )}
              <span className={s.attention ? 'font-medium text-amber-600 dark:text-amber-300' : 'text-muted-light dark:text-muted-dark'}>
                {s.compare}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
