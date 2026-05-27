/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { User as UserIcon, LogOut, ExternalLink, ShieldAlert } from 'lucide-react';

interface AdminNavbarProps {
  title: string;
}

export const AdminNavbar: React.FC<AdminNavbarProps> = ({ title }) => {
  const { currentUser, logoutUser } = useApp();
  const navigate = useNavigate();

  return (
    <header id="admin-header" className="h-20 bg-[#161616] border-b border-[#222222] px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm/5 shrink-0">
      
      {/* Title */}
      <div>
        <h1 className="text-lg font-serif font-semibold text-white tracking-tight">
          {title}
        </h1>
        <p className="text-[10px] text-stone-500 font-mono tracking-wider uppercase mt-0.5">
          System Control Panel
        </p>
      </div>

      {/* Admin meta */}
      <div className="flex items-center gap-6">
        
        {/* Open Storefront */}
        <Link
          to="/"
          className="hidden sm:flex items-center gap-1.5 text-xs text-stone-400 hover:text-[#C5A059] font-medium transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>View Public Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        {/* User context */}
        {currentUser ? (
          <div className="flex items-center gap-3 pl-6 border-l border-[#222222]">
            <div className="text-right hidden md:block">
              <div className="text-sm font-semibold text-stone-200 leading-none">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-[#C5A059] font-mono tracking-wider font-bold uppercase mt-1">
                🛡️ System Operations {currentUser.role}
              </div>
            </div>
            
            <div className="w-10 h-10 rounded-full bg-[#0D0D0D] text-[#C5A059] border border-[#222222] flex items-center justify-center text-sm font-mono font-bold uppercase select-none shrink-0">
              {currentUser.name.charAt(0)}
            </div>

            <button
              onClick={() => {
                logoutUser();
                navigate('/login');
              }}
              className="p-2 text-stone-500 hover:text-rose-405 hover:bg-rose-950/30 rounded-xl transition"
              title="Logout Operations"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 bg-[#C5A059] text-black rounded-lg hover:bg-[#D8B772] transition shadow-sm"
          >
            <UserIcon className="w-4 h-4" />
            <span>Login Ops</span>
          </Link>
        )}
      </div>

    </header>
  );
};
