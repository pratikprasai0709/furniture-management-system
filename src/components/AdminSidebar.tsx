/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  History, 
  Warehouse, 
  Settings, 
  Users, 
  LayoutDashboard, 
  ArrowLeft, 
  Tag, 
  ShoppingBag,
  Layers
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const { currentUser } = useApp();

  const links = [
    { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/products', label: 'Products', icon: Warehouse },
    { to: '/admin/categories', label: 'Categories', icon: Tag },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/admin/users', label: 'Users', icon: Users },
  ];

  return (
    <aside id="admin-sidebar" className="w-64 bg-stone-900 text-stone-300 flex flex-col h-screen sticky top-0 shrink-0 border-r border-[#222222]">
      {/* Brand Profile header */}
      <div className="h-20 flex items-center px-6 border-b border-[#222222] gap-2 shrink-0">
        <Layers className="w-6 h-6 text-[#C5A059]" />
        <span className="font-serif font-bold text-white tracking-widest uppercase text-base">
          Aurelia Studio
        </span>
        <span className="text-[9px] bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/25 px-1.5 py-0.5 rounded uppercase tracking-wider font-mono font-bold">
          Console
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        <div className="text-[10px] uppercase font-mono tracking-widest text-[#C5A059] px-3 mb-3 font-semibold">
          Console Navigation
        </div>
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium transition duration-200 hover:bg-[#161616] hover:text-white ${
                  isActive ? 'bg-[#161616] text-[#C5A059] font-bold shadow-inner' : 'text-stone-400'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer shortcut to storefront */}
      <div className="p-4 border-t border-[#222222] shrink-0 bg-stone-950/40">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#161616] hover:bg-[#222222] border border-[#222222] text-white text-xs font-semibold rounded-lg transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Storefront</span>
        </Link>
      </div>
    </aside>
  );
};
