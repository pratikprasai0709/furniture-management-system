/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useLocation, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { User, Heart, ShoppingBag, Eye, Trash2, Edit, Save, Compass, CheckCircle2 } from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { 
    currentUser, 
    orders, 
    products, 
    wishlist, 
    toggleWishlist, 
    showToast,
    users,
    editProduct // wait, users list edit
  } = useApp();
  
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to login if user isn't authenticated
  useEffect(() => {
    if (!currentUser) {
      showToast('Please sign in to view your dashboard.', 'info');
      navigate('/login');
    }
  }, [currentUser, navigate]);

  // Read tab from state or default
  const stateTab = location.state as { activeTab?: 'profile' | 'orders' | 'wishlist' } | null;
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist'>(
    stateTab?.activeTab || 'profile'
  );

  // Edit profile states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setPhone(currentUser.phone || '');
      setAddress(currentUser.address || '');
    }
  }, [currentUser]);

  if (!currentUser) {
    return null;
  }

  // Handle saving of edited bio fields
  const handleSaveBioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Name cannot be left empty.', 'error');
      return;
    }
    
    // Save locally
    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.address = address;
    
    // Sync back to local storage
    localStorage.setItem('fms_current_user', JSON.stringify(currentUser));
    
    // Also update in users list state if possible
    const savedUsers = localStorage.getItem('fms_users');
    if (savedUsers) {
      const parsed = JSON.parse(savedUsers);
      const updated = parsed.map((u: any) => u.id === currentUser.id ? { ...u, name, phone, address } : u);
      localStorage.setItem('fms_users', JSON.stringify(updated));
    }

    setIsEditing(false);
    showToast('Profile bio updated successfully!', 'success');
  };

  // Find user orders (by matching email)
  const myOrders = orders.filter((o) => o.customerEmail.toLowerCase() === currentUser.email.toLowerCase());

  // Find wishlist Products
  const myWishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Banner Welcome Display */}
        <div className="bg-[#161616] rounded-3xl border border-[#222222] p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 shadow-sm">
          
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#0D0D0D] border border-[#222222] text-[#C5A059] flex items-center justify-center text-xl font-mono font-bold uppercase select-none shadow">
              {currentUser.name.charAt(0)}
            </div>
            
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-serif font-semibold text-white tracking-tight">
                Welcome back, {currentUser.name}
              </h2>
              <div className="flex items-center gap-2 justify-center sm:justify-start mt-1">
                <span className="text-xs text-[#C5A059] font-mono">ID: {currentUser.id}</span>
                <span className="text-[10px] bg-[#0D0D0D] text-stone-400 px-2 py-0.5 rounded uppercase font-bold tracking-wider font-mono border border-[#222222]">
                  {currentUser.role} Account
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {currentUser.role === 'admin' && (
              <RouterLink
                to="/admin"
                className="bg-[#C5A059] hover:bg-[#D8B772] text-black px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition text-center shadow"
              >
                Go to Admin Dashboard Panel
              </RouterLink>
            )}
          </div>

        </div>

        {/* Multi tab grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel Selection Tabs */}
          <nav className="lg:col-span-3 bg-[#161616] rounded-2xl border border-[#222222] p-4 space-y-1 shadow-sm">
            <div className="text-[10px] uppercase font-mono tracking-widest text-stone-500 px-3.5 mb-3 font-semibold select-none">
              Account Control Tabs
            </div>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeTab === 'profile'
                  ? 'bg-[#C5A059] text-black shadow font-bold'
                  : 'text-stone-400 hover:bg-[#0D0D0D] hover:text-[#C5A059]'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span>My Profile & Address</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium pr-2 transition ${
                activeTab === 'orders'
                  ? 'bg-[#C5A059] text-black shadow font-bold'
                  : 'text-stone-400 hover:bg-[#0D0D0D] hover:text-[#C5A059]'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <div className="flex-1 flex justify-between items-center text-left">
                <span>Order History Logs</span>
                <span className={`text-[10px] font-mono px-2 py-0.2 rounded-full font-bold ${activeTab === 'orders' ? 'bg-black/20 text-black' : 'bg-[#0D0D0D] text-stone-400 border border-[#222222]'}`}>
                  {myOrders.length}
                </span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium pr-2 transition ${
                activeTab === 'wishlist'
                  ? 'bg-[#C5A059] text-black shadow font-bold'
                  : 'text-stone-400 hover:bg-[#0D0D0D] hover:text-[#C5A059]'
              }`}
            >
              <Heart className="w-4 h-4 shrink-0" />
              <div className="flex-1 flex justify-between items-center text-left">
                <span>Saved Wishlists</span>
                <span className={`text-[10px] font-mono px-2 py-0.2 rounded-full font-bold ${activeTab === 'wishlist' ? 'bg-black/20 text-black' : 'bg-[#0D0D0D] text-stone-400 border border-[#222222]'}`}>
                  {myWishlistProducts.length}
                </span>
              </div>
            </button>
          </nav>

          {/* Right panel details area */}
          <div className="lg:col-span-9 bg-[#161616] rounded-3xl border border-[#222222] p-6 sm:p-8 shadow-sm">
            
            {/* SUBTAB: PROFILE */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="border-b border-[#222222] pb-4 flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-white">
                      Personal Registration details
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      These details expedite bespoke shipping logs during checkout automatically.
                    </p>
                  </div>
                  
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1.5 text-xs font-semibold border border-[#222222] bg-[#0D0D0D] hover:bg-[#161616] rounded-lg px-3 py-1.5 text-[#C5A059] transition cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit Bio</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveBioSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Display Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                        Recipient Name
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0D0D0D] disabled:bg-[#0D0D0D]/45 border border-[#222222] disabled:border-[#222222]/30 rounded-lg text-xs py-3 px-3.5 text-white focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                      />
                    </div>

                    {/* Regist email (Cannot change) */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                        Registration Email Account
                      </label>
                      <input
                        type="email"
                        disabled
                        value={currentUser.email}
                        className="w-full bg-[#0D0D0D]/40 border border-[#222222]/40 rounded-lg text-xs py-3 px-3.5 text-stone-500 cursor-not-allowed font-mono"
                      />
                    </div>

                    {/* Active phone */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                        Mobile Phone Vector
                      </label>
                      <input
                        type="tel"
                        disabled={!isEditing}
                        placeholder="Not yet provided"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#0D0D0D] disabled:bg-[#0D0D0D]/45 border border-[#222222] disabled:border-[#222222]/30 rounded-lg text-xs py-3 px-3.5 text-white focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                      />
                    </div>

                    {/* Active physical address */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                        Primary Shipping Address
                      </label>
                      <textarea
                        disabled={!isEditing}
                        rows={3}
                        placeholder="Not yet specified (Specify to autofill checking screens)"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-[#0D0D0D] disabled:bg-[#0D0D0D]/45 border border-[#222222] disabled:border-[#222222]/30 rounded-lg text-xs py-3 px-3.5 text-white focus:outline-none focus:ring-1 focus:ring-[#C5A059] resize-none leading-relaxed"
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-2.5 pt-2 justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditing(false);
                          setName(currentUser.name);
                          setPhone(currentUser.phone || '');
                          setAddress(currentUser.address || '');
                        }}
                        className="text-xs font-semibold px-4 py-2 border border-[#222222] bg-[#0D0D0D] hover:bg-[#161616] rounded-lg text-stone-400"
                      >
                        Cancel
                      </button>
                      
                      <button
                        type="submit"
                        className="flex items-center gap-1 text-xs font-semibold px-5 py-2 bg-[#C5A059] hover:bg-[#D8B772] text-black rounded-lg shadow cursor-pointer font-bold"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Profile Details</span>
                      </button>
                    </div>
                  )}

                </form>
              </div>
            )}

            {/* SUBTAB: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="border-b border-[#222222] pb-4">
                  <h3 className="text-lg font-serif font-semibold text-white">
                    Bespoke Order Histories ({myOrders.length})
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    View active status or download material tracking metrics. Since mock data is reactive, checkout order placement lists instantly refresh.
                  </p>
                </div>

                {myOrders.length > 0 ? (
                  <div className="space-y-6">
                    {myOrders.map((order) => {
                      const isPending = order.status === 'Pending';
                      const isShipped = order.status === 'Shipped';
                      const isDelivered = order.status === 'Delivered';

                      return (
                        <div key={order.id} className="border border-[#222222] bg-[#0D0D0D]/60 rounded-2xl p-5 sm:p-6 space-y-4">
                          
                          {/* Order Header info */}
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5 pb-4 border-b border-[#222222]">
                            <div className="flex items-baseline gap-3">
                              <span className="text-xs text-stone-500 font-mono">Invoice</span>
                              <strong className="text-sm font-semibold text-white font-mono">{order.id}</strong>
                            </div>

                            <div className="flex flex-wrap gap-3 items-center text-xs">
                              <span className="text-stone-500 font-mono">
                                Placed: {new Date(order.createdAt).toLocaleDateString()}
                              </span>
                              <span className="text-stone-600">•</span>
                              <span className="font-mono font-semibold text-[#C5A059]">
                                Total: ${order.totalAmount}
                              </span>
                              
                              {/* STATUS BADGE */}
                              {isPending && (
                                <span className="bg-amber-950/40 text-amber-500 border border-amber-500/30 text-[10px] font-bold font-mono py-0.5 px-2.5 rounded-full uppercase">
                                  ● {order.status}
                                </span>
                              )}
                              {isShipped && (
                                <span className="bg-blue-950/40 text-blue-400 border border-blue-500/30 text-[10px] font-bold font-mono py-0.5 px-2.5 rounded-full uppercase">
                                  ● {order.status}
                                </span>
                              )}
                              {isDelivered && (
                                <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold font-mono py-0.5 px-2.5 rounded-full uppercase flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>{order.status}</span>
                                </span>
                              )}
                            </div>
                          </div>

                          {/* List of order products */}
                          <div className="divide-y divide-[#222222]">
                            {order.items.map((it) => (
                              <div key={`${it.productId}-${it.selectedColor}`} className="py-2.5 flex justify-between items-center text-xs first:pt-0 last:pb-0">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-[#161616] border border-[#222222] rounded overflow-hidden shrink-0">
                                    <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                    <h4 className="font-serif font-semibold text-stone-200">{it.name}</h4>
                                    <p className="text-[10px] text-stone-500 font-mono uppercase mt-0.5">
                                      Hue: {it.selectedColor} • Qty: {it.quantity}
                                    </p>
                                  </div>
                                </div>
                                <span className="font-mono font-semibold text-[#C5A059]">${it.price * it.quantity}</span>
                              </div>
                            ))}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-[#0D0D0D] rounded-2xl border border-dashed border-[#222222] text-stone-500 space-y-3">
                    <ShoppingBag className="w-8 h-8 mx-auto text-stone-600" />
                    <p className="text-sm font-light max-w-xs mx-auto text-stone-400">
                      You haven&apos;t placed any architectural orders yet.
                    </p>
                    <RouterLink
                      to="/shop"
                      className="inline-block text-xs font-semibold text-[#C5A059] hover:underline"
                    >
                      Browse curations catalog ➔
                    </RouterLink>
                  </div>
                )}

              </div>
            )}

            {/* SUBTAB: WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div className="border-b border-[#222222] pb-4">
                  <h3 className="text-lg font-serif font-semibold text-white">
                    My Saved Wishlist ({myWishlistProducts.length})
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Click custom designs or remove records below easily.
                  </p>
                </div>

                {myWishlistProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {myWishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="flex border border-[#222222] bg-[#0D0D0D] rounded-xl p-3 items-center justify-between hover:bg-[#161616] transition duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 bg-[#161616] border border-[#222222] rounded-lg overflow-hidden shrink-0">
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-serif font-semibold text-white text-xs leading-snug line-clamp-1">{p.name}</h4>
                            <p className="text-[10px] font-semibold text-[#C5A059] font-mono mt-0.5">${p.price}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <RouterLink
                            to={`/product/${p.id}`}
                            className="p-1.5 bg-[#161616] hover:bg-[#222222] border border-[#222222] rounded-full text-[#C5A059] text-[10px] transition"
                            title="View model specification info"
                          >
                            <Eye className="w-4 h-4 text-[#C5A059]" />
                          </RouterLink>
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="p-1.5 hover:bg-rose-950/50 rounded-full text-stone-500 hover:text-rose-500 transition border border-transparent hover:border-rose-900/40"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-[#0D0D0D] rounded-2xl border border-dashed border-[#222222] text-stone-500 space-y-3">
                    <Heart className="w-8 h-8 mx-auto text-stone-600" />
                    <p className="text-sm font-light text-stone-400 max-w-xs mx-auto">
                      Your saved list is currently empty.
                    </p>
                    <RouterLink
                      to="/shop"
                      className="inline-block text-xs font-semibold text-[#C5A059] hover:underline"
                    >
                      Go to furniture list ➔
                    </RouterLink>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};
