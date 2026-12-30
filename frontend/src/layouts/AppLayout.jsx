import { Outlet } from 'react-router';
import Navbar from '../components/organisms/Navbar';

export default function AppLayout({ productCount }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar productCount={productCount} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
