import { useState } from 'react';
import { Moon, Store, Sun, Bell, Check } from 'lucide-react';
import { BRAND } from '@/data/mockData';
import { Card, SectionHeader } from '@/components/ui';

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-brand-700' : 'bg-line-light dark:bg-line-dark'}`}
      role="switch"
      aria-checked={on}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          on ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}

export function SettingsPage({
  dark,
  onToggleDark,
}: {
  dark: boolean;
  onToggleDark: () => void;
}) {
  const [storeName, setStoreName] = useState(BRAND.name);
  const [email, setEmail] = useState('tanvir@trivan.com');
  const [phone, setPhone] = useState('+880 1712-000000');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const inputCls =
    'w-full rounded-xl border border-line-light bg-card-light px-3.5 py-2.5 text-sm text-ink-light focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-line-dark dark:bg-card-dark dark:text-ink-dark';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="p-5 sm:p-6">
        <SectionHeader title="Store Profile" subtitle="Basic details about your brand." />
        <div className="mt-5 flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-700 font-display text-2xl font-semibold text-white">
            T
          </span>
          <div>
            <p className="text-sm font-medium text-ink-light dark:text-ink-dark">Brand avatar</p>
            <p className="text-xs text-muted-light dark:text-muted-dark">Initials are used as your logo.</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Store name</span>
            <input value={storeName} onChange={(e) => setStoreName(e.target.value)} className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Contact email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Support phone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
          </label>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <SectionHeader title="Appearance" subtitle="Choose how the dashboard looks to you." />
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-light dark:bg-surface-dark">
              {dark ? <Moon className="h-4 w-4 text-ink-light dark:text-ink-dark" /> : <Sun className="h-4 w-4 text-ink-light dark:text-ink-dark" />}
            </span>
            <div>
              <p className="text-sm font-medium text-ink-light dark:text-ink-dark">Dark mode</p>
              <p className="text-xs text-muted-light dark:text-muted-dark">Easier on the eyes at night.</p>
            </div>
          </div>
          <Toggle on={dark} onChange={() => onToggleDark()} />
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <SectionHeader title="Notifications" subtitle="Decide what you want to be alerted about." />
        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-light dark:bg-surface-dark">
                <Bell className="h-4 w-4 text-ink-light dark:text-ink-dark" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink-light dark:text-ink-dark">New order alerts</p>
                <p className="text-xs text-muted-light dark:text-muted-dark">Get notified when an order arrives.</p>
              </div>
            </div>
            <Toggle on={emailAlerts} onChange={setEmailAlerts} />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line-light pt-4 dark:border-line-dark">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-light dark:bg-surface-dark">
                <Store className="h-4 w-4 text-ink-light dark:text-ink-dark" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink-light dark:text-ink-dark">Low stock warnings</p>
                <p className="text-xs text-muted-light dark:text-muted-dark">Alert when a product drops to 10 pieces.</p>
              </div>
            </div>
            <Toggle on={lowStockAlerts} onChange={setLowStockAlerts} />
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 dark:text-brand-300">
            <Check className="h-4 w-4" /> Settings saved
          </span>
        )}
        <button
          onClick={save}
          className="rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-medium text-white shadow-card transition-colors hover:bg-brand-600"
        >
          Save Changes
        </button>
      </div>

      <p className="text-center text-xs text-muted-light dark:text-muted-dark">
        Store profile changes are kept for this session only — saving to a database is coming next.
      </p>
    </div>
  );
}
