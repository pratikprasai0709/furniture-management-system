/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, User as UserIcon, LogOut, LayoutDashboard, Search, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { cart, wishlist, currentUser, logoutUser, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchVal, setSearchVal] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal('');
      setMobileMenuOpen(false);
    }
  };

  const currentPath = location.pathname;

  return (
    <header id="store-header" className="sticky top-0 z-40 bg-stone-50/90 backdrop-blur-md border-b border-stone-200/80">
      {/* Top Bar for Admin Shortcut Notification */}
      <div className="bg-[#0A0A0A] text-[#C5A059] border-b border-[#222222] text-xs px-4 py-2 text-center flex items-center justify-between gap-2 overflow-hidden font-mono tracking-wider">
        <div className="flex-1 text-center font-medium">
          ✨ PROMOTIONAL OFFER: Complimentary shipping on all bespoke travertine collection items.
        </div>
        <Link
          to="/admin"
          className="bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/35 px-2.5 py-0.5 rounded text-[10px] whitespace-nowrap transition"
        >
          Console: Admin Panel ➔
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-stone-600 hover:text-stone-900 p-1"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link to="/" className="text-xl sm:text-2xl font-serif tracking-widest text-[#C5A059] hover:text-[#D8B772] uppercase font-bold">
              Aurelia
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-600">
            <Link to="/" className={`hover:text-stone-900 transition ${currentPath === '/' ? 'text-stone-900 font-semibold' : ''}`}>
              Home
            </Link>
            <Link to="/shop" className={`hover:text-stone-900 transition ${currentPath === '/shop' ? 'text-stone-900 font-semibold' : ''}`}>
              Shop Catalog
            </Link>
            <Link to="/profile" className={`hover:text-stone-900 transition ${currentPath === '/profile' ? 'text-stone-900 font-semibold' : ''}`}>
              Orders & Bio
            </Link>
          </nav>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-64">
            <input
              type="text"
              placeholder="Search designs (e.g., Sofa, Oak)..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-stone-100/80 hover:bg-stone-100 text-xs rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-stone-400 placeholder-stone-400 transition"
            />
            <button type="submit" className="absolute right-3.5 text-stone-400 hover:text-stone-900">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Icons Bar */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Wishlist */}
            <Link
              to="/profile"
              state={{ activeTab: 'wishlist' }}
              className="relative p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full transition"
              title="Wishlist"
            >
              <Heart className="w-5 h-5 text-stone-600" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full transition"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-stone-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Account controls */}
            {currentUser ? (
              <div className="flex items-center gap-2 border-l border-stone-200 pl-3 sm:pl-4">
                <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-stone-200 text-stone-700 flex items-center justify-center text-xs font-semibold uppercase font-mono group-hover:bg-stone-300 transition shrink-0">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="hidden xl:block text-left">
                    <div className="text-xs font-medium text-stone-800 leading-none">{currentUser.name}</div>
                    <div className="text-[10px] text-stone-500 capitalize leading-none mt-1">{currentUser.role}</div>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    logoutUser();
                    navigate('/login');
                  }}
                  className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-xs text-stone-700 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-full font-medium transition"
              >
                <UserIcon className="w-4 h-5" />
                <span>Log In</span>
              </Link>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-stone-50 px-4 py-4 space-y-4 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="flex items-center relative w-full mb-3">
            <input
              type="text"
              placeholder="Search furniture items..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-white border border-stone-200 text-xs rounded-full py-3.5 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-stone-400 placeholder-stone-400"
            />
            <button type="submit" className="absolute right-3.5 text-stone-500">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-col gap-3 font-medium text-stone-700">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 border-b border-stone-100 hover:text-stone-900"
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 border-b border-stone-100 hover:text-stone-900"
            >
              Shop Catalog
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 border-b border-stone-100 hover:text-stone-900"
            >
              My Orders & Profile
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-stone-900 font-semibold flex items-center gap-2 text-stone-850"
            >
              <LayoutDashboard className="w-4 h-4 text-stone-900" />
              <span>Admin Dash Console</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
