/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { CheckCircle, Shield, CreditCard, Receipt, ArrowRight, ArrowLeft } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, currentUser, placeOrder, showToast } = useApp();
  const navigate = useNavigate();

  // If cart is empty, redirect back to cart
  useEffect(() => {
    if (cart.length === 0 && !successOrderId) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  // Form states
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [shippingAddress, setShippingAddress] = useState(currentUser?.address || '');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Card'>('Card');

  // Credit Card Mock fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Post checkout success states
  const [successOrderId, setSuccessOrderId] = useState<string | null>(null);

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const estTax = Math.round(subtotal * 0.08);
  const finalTotal = subtotal + estTax;

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!customerName.trim()) {
      showToast('Recipient Name is required.', 'error');
      return;
    }
    if (!customerEmail.trim()) {
      showToast('Contact Email is required.', 'error');
      return;
    }
    if (!customerPhone.trim()) {
      showToast('Contact Phone is required for couriers.', 'error');
      return;
    }
    if (!shippingAddress.trim()) {
      showToast('Bespoke shipping address is required.', 'error');
      return;
    }

    if (paymentMethod === 'Card') {
      if (!cardNumber || cardNumber.length < 16) {
        showToast('Please type a valid 16-digit credit card number.', 'error');
        return;
      }
      if (!cardExpiry) {
        showToast('Please specify credit card expiry state.', 'error');
        return;
      }
      if (!cardCvv || cardCvv.length < 3) {
        showToast('CVV code is insufficient.', 'error');
        return;
      }
    }

    // Process order placing through context system
    const placedId = placeOrder({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      paymentMethod
    });

    setSuccessOrderId(placedId);
  };

  // Render Success Splash if order placed successfully
  if (successOrderId) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-lg mx-auto py-20 px-6 text-center space-y-7">
          <div className="inline-flex p-3 bg-emerald-950/40 border border-emerald-500 rounded-full text-[#C5A059]">
            <CheckCircle className="w-16 h-16 text-[#C5A059]" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-medium text-[#FFFFFF] tracking-tight">
              Order Arranged!
            </h2>
            <p className="text-sm text-stone-400 font-light">
              Your architectural interior setup is being prepared.
            </p>
          </div>

          <div className="bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-4 shadow-sm text-sm">
            <div className="flex justify-between border-b border-[#222222] pb-3 font-mono">
              <span className="text-stone-500">Invoice Number</span>
              <span className="font-semibold text-[#FFFFFF]">{successOrderId}</span>
            </div>
            
            <div className="flex justify-between border-b border-[#222222] pb-3">
              <span className="text-stone-500">Total Charged</span>
              <span className="font-mono font-semibold text-[#C5A059]">${finalTotal}</span>
            </div>

            <div className="flex justify-between border-b border-[#222222] pb-3 capitalize">
              <span className="text-stone-500">Logistics Protocol</span>
              <span className="font-semibold text-white">{paymentMethod}</span>
            </div>

            <div className="text-left py-1 text-xs text-stone-450 font-light leading-relaxed">
              <strong className="font-semibold text-stone-400 block mb-1">Shipping Destination:</strong>
              {shippingAddress}
            </div>
          </div>

          <p className="text-xs text-stone-500 font-light">
            An artisan setup coordinator will phone you at <strong className="font-semibold text-[#C5A059]">{customerPhone}</strong> to verify optimal delivery timing vectors prior to crated shipping.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <RouterLink
              to="/profile"
              className="flex-1 bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold text-xs py-3 rounded-xl transition uppercase tracking-wider"
            >
              My Order Histories
            </RouterLink>
            <RouterLink
              to="/shop"
              className="flex-1 border border-[#222222] bg-[#161616] hover:bg-[#0D0D0D] text-white font-semibold text-xs py-3 rounded-xl transition uppercase tracking-wider"
            >
              Return to Shop
            </RouterLink>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <RouterLink to="/cart" className="text-xs font-semibold text-stone-500 hover:text-[#C5A059] flex items-center gap-1.5 transition">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Cart page</span>
          </RouterLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT CONTAINER: Form fields */}
          <div className="lg:col-span-7">
            <form onSubmit={handlePlaceOrderSubmit} className="space-y-8 bg-[#161616] rounded-2xl border border-[#222222] p-6 sm:p-8 shadow-sm">
              
              <div>
                <h2 className="text-xl font-serif font-semibold text-[#FFFFFF] tracking-tight">
                  Bespoke Logistics Delivery
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Set recipient destination details for our heavy crated shipping teams.
                </p>
              </div>

              {/* Recipient meta fields grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pratik Prasai"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                    Contact Email Addr
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. pratikprasai667@gmail.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                    Active Mobile Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +977-9801234567"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white animate"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                    Shipping Physical Address
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Specify physical address (apartment, suite, avenue street, district city, postal)..."
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white resize-none leading-relaxed"
                  />
                </div>

              </div>

              {/* PAYMENT LAYOUT SELECTION */}
              <div className="border-t border-[#222222] pt-6 space-y-4">
                <div>
                  <h3 className="text-sm font-serif font-semibold text-white tracking-tight">
                    Logistics Payment System
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Safe transactions supporting Credit Card and Cash on Delivery (COD).
                  </p>
                </div>

                {/* Selection panel tabs */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Card Tab */}
                  <label
                    onClick={() => setPaymentMethod('Card')}
                    className={`border rounded-xl p-4 flex flex-col justify-between h-24 cursor-pointer transition select-none ${
                      paymentMethod === 'Card'
                        ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] ring-1 ring-[#C5A059]'
                        : 'border-[#222222] bg-[#0D0D0D] hover:bg-[#161616] text-stone-500'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <CreditCard className="w-5 h-5 text-[#C5A059]" />
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'Card' ? 'border-[#C5A059] bg-[#C5A059]' : 'border-[#222222]'}`}>
                        {paymentMethod === 'Card' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-stone-300">Upholstery Credit Card</span>
                  </label>

                  {/* COD Tab */}
                  <label
                    onClick={() => setPaymentMethod('COD')}
                    className={`border rounded-xl p-4 flex flex-col justify-between h-24 cursor-pointer transition select-none ${
                      paymentMethod === 'COD'
                        ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] ring-1 ring-[#C5A059]'
                        : 'border-[#222222] bg-[#0D0D0D] hover:bg-[#161616] text-stone-500'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <Receipt className="w-5 h-5 text-[#C5A059]" />
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'COD' ? 'border-[#C5A059] bg-[#C5A059]' : 'border-[#222222]'}`}>
                        {paymentMethod === 'COD' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-stone-300">Cash on Delivery</span>
                  </label>

                </div>

                {/* Input Fields for simulated Card */}
                {paymentMethod === 'Card' && (
                  <div className="space-y-4 p-5 bg-[#0D0D0D] rounded-xl border border-[#222222] animate-fade-in">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                        16-Digit Card Number
                      </label>
                      <input
                        type="text"
                        maxLength={16}
                        placeholder="4532 9901 8845 0341"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-[#161616] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white placeholder-stone-750 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                          Expiration (MM/YY)
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          placeholder="12/28"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-[#161616] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white placeholder-stone-750 font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                          CVV Security Code
                        </label>
                        <input
                          type="password"
                          maxLength={3}
                          placeholder="011"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-[#161616] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white placeholder-stone-750 font-mono"
                        />
                      </div>
                    </div>

                  </div>
                )}

              </div>

              {/* Place Order submit CTA button */}
              <button
                type="submit"
                className="w-full py-4 bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold rounded-xl text-xs uppercase tracking-widest transition shadow cursor-pointer"
              >
                Place Secure Order (${finalTotal})
              </button>

            </form>
          </div>

          {/* RIGHT CONTAINER: Invoice side column summary */}
          <div className="lg:col-span-5 bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-6 shadow-sm">
            <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#C5A059] border-b border-[#222222] pb-3">
              Checkout Invoice Summary
            </h3>

            {/* List of checkout items */}
            <div className="divide-y divide-[#222222] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="py-3 flex justify-between items-center gap-4 text-xs first:pt-0">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#0D0D0D] border border-[#222222] rounded-lg overflow-hidden shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-white line-clamp-1">{item.product.name}</h4>
                      <p className="text-[10px] text-stone-500 font-mono mt-0.5 capitalize">
                        Hue: {item.selectedColor} • Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-[#C5A059] shrink-0">
                    ${item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="border-t border-[#222222] pt-4 space-y-3 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Core Subtotal</span>
                <span className="font-mono font-semibold text-[#C5A059]">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes (8%)</span>
                <span className="font-mono font-semibold text-[#C5A059]">${estTax}</span>
              </div>
              <div className="flex justify-between">
                <span>Artisan Crating logistics</span>
                <span className="font-mono font-semibold text-emerald-500 uppercase">Complimentary</span>
              </div>
              
              <div className="border-t border-[#222222] pt-3 flex justify-between text-[#FFFFFF] font-serif">
                <span className="text-sm font-semibold">Total Invoice Amount</span>
                <span className="text-base font-bold font-mono text-[#C5A059]">${finalTotal}</span>
              </div>
            </div>

            {/* Security Guarantee signature */}
            <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#222222] text-[10px] text-stone-500 leading-relaxed flex items-start gap-2.5">
              <Shield className="w-5 h-5 text-[#C5A059] shrink-0" />
              <span>We guarantee strict verification of material quality prior to dispatch. Order logs are updated dynamically on user dashboard sheets instantly.</span>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
