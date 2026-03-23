import { Menu } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import type { ComponentType } from 'react';
import { ThemeToggle } from './ThemeToggle';

interface NavItem {
  label: string;
  path: string;
  icon: ComponentType<{ size?: number }>;
}

interface Props {
  navItems: NavItem[];
}

export const Layout = ({ navItems }: Props) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">Ops Scale IQ</div>
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} className="nav-link" onClick={() => setMenuOpen(false)}>
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <button className="btn btn-ghost mobile-only" onClick={() => setMenuOpen((v) => !v)} type="button">
            <Menu size={18} />
          </button>
          <div className="topbar-title">Intelligent Server Scaling</div>
          <ThemeToggle />
        </header>
        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};
