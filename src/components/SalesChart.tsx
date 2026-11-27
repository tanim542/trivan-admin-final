import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from 'recharts';
import { salesData } from '@/data/mockData';
import { Card, SectionHeader, formatTaka } from './ui';

interface SalesPoint {
  day: string;
  sales: number;
}

type Range = keyof typeof salesData;

function ChartTooltip({ active, payload, label }: TooltipContentProps<number, string>) {
  if (!active || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-line-light bg-card-light px-3.5 py-2.5 shadow-lift dark:border-line-dark dark:bg-card-dark">
      <p className="text-xs font-medium text-muted-light dark:text-muted-dark">{String(label)}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
        {formatTaka(Number(payload[0].value))}
      </p>
    </div>
  );
}

export function SalesChart({ dark }: { dark: boolean }) {
  const [range, setRange] = useState<Range>('weekly');
  const data = salesData[range];
  const total = useMemo(() => data.reduce((s, d) => s + d.sales, 0), [data]);

  const ranges: Range[] = ['weekly', 'monthly', 'yearly'];

  return (
    <Card className="p-5 sm:p-6">
      <SectionHeader
        title="Sales Overview"
        subtitle="Track your store's sales performance."
        action={
          <div className="flex rounded-xl border border-line-light bg-surface-light p-1 dark:border-line-dark dark:bg-surface-dark">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors sm:text-sm ${
                  range === r
                    ? 'bg-brand-700 text-white shadow-card'
                    : 'text-muted-light hover:text-ink-light dark:text-muted-dark dark:hover:text-ink-dark'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-4 flex items-baseline gap-2">
        <p className="font-display text-2xl font-semibold text-ink-light dark:text-ink-dark sm:text-3xl">
          {formatTaka(total)}
        </p>
        <p className="text-sm text-muted-light dark:text-muted-dark">
          total · {range === 'weekly' ? 'this week' : range === 'monthly' ? 'this month' : 'this year'}
        </p>
      </div>

      <div className="mt-5 h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke={dark ? '#2C352F' : '#E8ECE9'}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: dark ? '#9BA39D' : '#858B87', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: dark ? '#9BA39D' : '#858B87', fontSize: 12 }}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))}
            />
            <Tooltip content={(props) => <ChartTooltip {...(props as TooltipContentProps<number, string>)} />} cursor={{ stroke: dark ? '#3D8268' : '#245C46', strokeWidth: 1.5, strokeDasharray: '4 4' }} />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#245C46"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#245C46', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#245C46', stroke: dark ? '#1C231F' : '#FFFFFF', strokeWidth: 2.5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line-light pt-4 text-center dark:border-line-dark sm:text-left">
        <div>
          <p className="text-xs text-muted-light dark:text-muted-dark">Peak</p>
          <p className="mt-0.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
            {formatTaka(Math.max(...data.map((d) => d.sales)))}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-light dark:text-muted-dark">Average</p>
          <p className="mt-0.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
            {formatTaka(Math.round(total / data.length))}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-light dark:text-muted-dark">Lowest</p>
          <p className="mt-0.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
            {formatTaka(Math.min(...data.map((d) => d.sales)))}
          </p>
        </div>
      </div>
    </Card>
  );
}
