/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Shield } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, showToast } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const estTax = Math.round(subtotal * 0.08); // 8% mock tax
  const finalTotal = subtotal + estTax;

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      showToast('Your shopping cart is currently empty.', 'error');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h2 className="text-2xl sm:text-3.5xl font-serif font-medium text-stone-900 tracking-tight pb-6 border-b border-[#222222] mb-8">
          Your Selected Arrangements
        </h2>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT: Items List */}
            <div className="lg:col-span-8 bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-6 shadow-sm">
              <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500 mb-4">
                Cart Items ({cart.length})
              </h3>

              <div className="divide-y divide-[#222222]">
                {cart.map((item, idx) => {
                  const itemSubtotal = item.product.price * item.quantity;
                  return (
                    <div key={`${item.product.id}-${item.selectedColor}`} className="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 first:pt-0 last:pb-0">
                      
                      {/* Product details block */}
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-[#0D0D0D] rounded-xl overflow-hidden border border-[#222222] shrink-0">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <RouterLink
                            to={`/product/${item.product.id}`}
                            className="font-serif font-semibold text-white hover:text-[#C5A059] transition text-sm sm:text-base leading-snug line-clamp-1"
                          >
                            {item.product.name}
                          </RouterLink>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-stone-500 font-mono capitalize">
                            <span>Hue: {item.selectedColor}</span>
                            <span>•</span>
                            <span>{item.product.category}</span>
                          </div>
                          
                          {/* Unit price */}
                          <div className="text-xs font-semibold font-mono text-[#C5A059] mt-2 sm:hidden">
                            ${item.product.price} / unit
                          </div>
                        </div>
                      </div>

                      {/* Right-aligned column actions */}
                      <div className="flex items-center sm:justify-end gap-6 sm:gap-10 w-full sm:w-auto mt-2 sm:mt-0 justify-between">
                        
                        {/* Hidden Desktop Unit Price */}
                        <div className="hidden sm:block text-right text-xs text-stone-500 font-mono">
                          <div className="text-[#C5A059] font-semibold">${item.product.price}</div>
                          <span>each</span>
                        </div>

                        {/* Adjust qty */}
                        <div className="flex items-center border border-[#222222] rounded-lg p-0.5 bg-[#0D0D0D]">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#161616] rounded text-[#D1D1D1] transition text-sm cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#161616] rounded text-[#D1D1D1] transition text-sm cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        {/* Price Subtotal summary */}
                        <div className="text-right text-sm font-semibold font-mono text-[#C5A059] shrink-0 w-20">
                          ${itemSubtotal}
                        </div>

                        {/* Trash */}
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                          className="p-1.5 text-stone-500 hover:text-rose-500 hover:bg-[#1c1c1c] rounded-lg transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Back link */}
              <div className="border-t border-[#222222] pt-6">
                <RouterLink
                  to="/shop"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-[#C5A059] transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Keep Shopping Architectures</span>
                </RouterLink>
              </div>
            </div>

            {/* RIGHT: Totals Bill card */}
            <div className="lg:col-span-4 bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-6 shadow-sm">
              <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#C5A059] border-b border-[#222222] pb-3">
                Order Invoice Summary
              </h3>

              <div className="space-y-3.5 text-xs text-stone-400">
                <div className="flex justify-between">
                  <span className="font-light">Subtotal</span>
                  <span className="font-semibold font-mono text-[#C5A059]">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-light">Estimated Tax (8%)</span>
                  <span className="font-semibold font-mono text-[#C5A059]">${estTax}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-light">Upholstery Logistics Service</span>
                  <span className="font-semibold uppercase font-mono text-emerald-500">Complimentary</span>
                </div>

                <div className="border-t border-[#222222] pt-3.5 flex justify-between text-[#FFFFFF] font-serif">
                  <span className="font-semibold text-sm">Estimated Total</span>
                  <span className="text-lg font-bold font-mono text-[#C5A059]">${finalTotal}</span>
                </div>
              </div>

              {/* Secure checkout seals */}
              <div className="bg-[#0D0D0D] rounded-xl p-3 border border-[#222222] flex items-center gap-2.5 text-[10px] text-stone-500 leading-snug">
                <Shield className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span>Our transactions are secure and encrypted. Return within 30 days for bespoke exchange credit options.</span>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleCheckoutClick}
                className="w-full flex items-center justify-center gap-2 py-4 bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        ) : (
          <div className="bg-[#161616] rounded-3xl border border-[#222222] p-16 text-center max-w-xl mx-auto space-y-4 shadow-sm/5">
            <ShoppingBag className="w-12 h-12 text-[#C5A059] mx-auto" />
            <h3 className="text-lg font-serif font-semibold text-white">
              Your cart is currently silent
            </h3>
            <p className="text-sm text-stone-500 font-light max-w-xs mx-auto">
              Explore our boutique curated collections of travertine solid dining tables, bouclé curved sofas, and floating bed frameworks.
            </p>
            <RouterLink
              to="/shop"
              className="inline-flex items-center gap-1.5 bg-[#C5A059] hover:bg-[#D8B772] text-black rounded-lg px-6 py-3 text-xs font-bold transition shadow"
            >
              <span>Explore Shop Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
