import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, User, Heart, FileText,
  Users, Dog, ClipboardList, ChevronLeft, ChevronRight,
  PawPrint
} from 'lucide-react';

interface SidebarProps {
  isAdmin: boolean;
}

export default function Sidebar({ isAdmin }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const adminLinks = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/pets', label: 'Pets', icon: Dog },
    { path: '/admin/applications', label: 'Applications', icon: ClipboardList },
  ];

  const userLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/dashboard/profile', label: 'Profile', icon: User },
    { path: '/dashboard/favorites', label: 'Favorites', icon: Heart },
    { path: '/dashboard/applications', label: 'Applications', icon: FileText },
  ];

  const links = isAdmin ? adminLinks : userLinks;
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-white border-r border-primary-100 z-40 transition-all duration-300 flex flex-col ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center gap-3 p-4 h-20 border-b border-primary-100">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
          <PawPrint className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-dark font-display tracking-tight">
            PET<span className="text-primary">HOME</span>
          </span>
        )}
      </div>

      <nav className="flex-1 py-6 px-2 space-y-1">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
              isActive(link.path)
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'text-dark-300 hover:bg-primary-50 hover:text-primary'
            }`}
            title={collapsed ? link.label : undefined}
          >
            <link.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span>{link.label}</span>}
          </Link>
        ))}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center p-3 border-t border-primary-100 text-dark-300 hover:text-primary transition-colors"
      >
        {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>
    </aside>
  );
}
