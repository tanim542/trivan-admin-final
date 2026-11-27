import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { DashboardPage } from '@/pages/DashboardPage';
import { OrdersPage } from '@/pages/OrdersPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { CustomersPage } from '@/pages/CustomersPage';
import { SettingsPage } from '@/pages/SettingsPage';
import type { Page } from '@/data/types';

const pageLabels: Record<Page, string> = {
  dashboard: 'Dashboard',
  orders: 'Orders',
  products: 'Products',
  customers: 'Customers',
  settings: 'Settings',
};

function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [dark, setDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  const navigate = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
  };

  const globalSearch = (value: string) => {
    setSearch(value);
    // Jumping to a section makes results visible; clearing keeps the user where they are.
    const q = value.trim().toLowerCase();
    if (!q) return;
    if (q.startsWith('#trv') && page !== 'orders') setPage('orders');
    else if (page === 'dashboard' && q) setPage('products');
  };

  return (
    <div className="min-h-screen bg-surface-light dark:bg-surface-dark">
      <Sidebar
        active={page}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="lg:pl-72">
        <Topbar
          pageLabel={pageLabels[page]}
          search={search}
          onSearch={globalSearch}
          dark={dark}
          onToggleDark={() => setDark((v) => !v)}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onNavigate={(p) => setPage(p)}
        />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          {page === 'dashboard' && <DashboardPage onNavigate={navigate} dark={dark} />}
          {page === 'orders' && <OrdersPage search={search} />}
          {page === 'products' && <ProductsPage search={search} onAddProduct={() => setPage('settings')} />}
          {page === 'customers' && <CustomersPage search={search} />}
          {page === 'settings' && <SettingsPage dark={dark} onToggleDark={() => setDark((v) => !v)} />}
        </main>
      </div>
    </div>
  );
}

export default App;
