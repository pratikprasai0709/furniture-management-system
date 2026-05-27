/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from '../../components/AdminSidebar';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Order } from '../../types';
import { CheckCircle, Truck, PackageCheck, AlertCircle, ShoppingBag } from 'lucide-react';

export const OrderManagement: React.FC = () => {
  const { orders, updateOrderStatus, showToast } = useApp();

  const handleStatusSelectorChange = (id: string, newStatus: Order['status']) => {
    updateOrderStatus(id, newStatus);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <AdminNavbar title="Logistics Order Console" />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b border-stone-200 pb-5">
            <div>
              <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase">
                Fulfillment Sheets
              </p>
              <h2 className="text-xl font-display font-medium text-stone-900 tracking-tight mt-0.5">
                Manage Placed Arrangements
              </h2>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-stone-500 font-mono font-semibold mt-2 sm:mt-0">
              <span>Fulfillment volume: {orders.length} orders total</span>
            </div>
          </div>

          {/* Orders log database row table */}
          <div className="bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm">
            {orders.length > 0 ? (
              <div className="overflow-x-auto text-left select-none">
                <table className="w-full text-left text-xs text-stone-605 border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-stone-50/50 border-b border-stone-100 font-mono text-stone-400 font-semibold uppercase">
                      <th className="py-3 px-4 w-28">Invoice ID</th>
                      <th className="py-3 px-4">Recipient Info</th>
                      <th className="py-3 px-4">Contact vector</th>
                      <th className="py-3 px-4">Order Products list</th>
                      <th className="py-3 px-4">Payment Method</th>
                      <th className="py-3 px-4">Checkout Total</th>
                      <th className="py-3 px-4 text-center">Logistics Status Badge</th>
                      <th className="py-3 px-4 text-right">Update Status Dropdown</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {orders.map((o) => {
                      const isPending = o.status === 'Pending';
                      const isShipped = o.status === 'Shipped';
                      const isDelivered = o.status === 'Delivered';

                      return (
                        <tr key={o.id} className="hover:bg-stone-50/50 transition">
                          
                          {/* ID */}
                          <td className="py-4 px-4 font-mono font-bold text-stone-900">
                            {o.id}
                          </td>

                          {/* Customer */}
                          <td className="py-4 px-4">
                            <div className="font-semibold text-stone-850">{o.customerName}</div>
                            <div className="text-[10px] text-stone-400 font-mono leading-none mt-1">{o.customerEmail}</div>
                          </td>

                          {/* Courier shipping */}
                          <td className="py-4 px-4">
                            <div className="font-medium text-stone-750">{o.customerPhone}</div>
                            <div className="text-[10px] text-stone-400 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap leading-none mt-1" title={o.shippingAddress}>
                              {o.shippingAddress}
                            </div>
                          </td>

                          {/* Products Details list */}
                          <td className="py-4 px-4 max-w-sm">
                            <div className="flex flex-col gap-1 text-[11px] leading-tight">
                              {o.items.map((it, idx) => (
                                <div key={`${it.productId}-${idx}`} className="font-sans text-stone-800">
                                  <span>{it.quantity}x</span> <strong className="font-medium">{it.name}</strong> 
                                  <span className="text-stone-400 font-mono capitalize ml-0.5">({it.selectedColor})</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          {/* Payment method */}
                          <td className="py-4 px-4 uppercase font-bold text-[10px] tracking-wider font-mono">
                            {o.paymentMethod}
                          </td>

                          {/* Grand total price */}
                          <td className="py-4 px-4 font-mono font-semibold text-stone-900 text-sm">
                            ${o.totalAmount}
                          </td>

                          {/* Status Badge */}
                          <td className="py-4 px-4 text-center">
                            {isPending && (
                              <span className="bg-amber-100 border border-amber-200/50 text-amber-805 text-[10px] font-bold font-mono py-1 px-2.5 rounded-full uppercase">
                                Pending
                              </span>
                            )}
                            {isShipped && (
                              <span className="bg-blue-100 border border-blue-200/50 text-blue-805 text-[10px] font-bold font-mono py-1 px-2.5 rounded-full uppercase">
                                Shipped
                              </span>
                            )}
                            {isDelivered && (
                              <span className="bg-emerald-100 border border-emerald-200/50 text-emerald-805 text-[10px] font-bold font-mono py-1 px-2.5 rounded-full uppercase flex items-center justify-center gap-1">
                                <PackageCheck className="w-3.5 h-3.5 shrink-0" />
                                <span>Delivered</span>
                              </span>
                            )}
                          </td>

                          {/* Action Select dropdown update */}
                          <td className="py-4 px-4 text-right">
                            <select
                              value={o.status}
                              onChange={(e) => handleStatusSelectorChange(o.id, e.target.value as Order['status'])}
                              className="bg-stone-50 hover:bg-white border border-stone-200 rounded-lg text-xs font-semibold py-1.5 px-2 text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 cursor-pointer text-center"
                            >
                              <option value="Pending">🛡️ Mark: Pending</option>
                              <option value="Shipped">🚚 Mark: Shipped</option>
                              <option value="Delivered">📦 Mark: Delivered</option>
                            </select>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center p-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
                <h3 className="text-base font-display font-semibold text-stone-850">
                  No active arrangements captured
                </h3>
                <p className="text-sm text-stone-500 font-light max-w-xs mx-auto">
                  To trace fulfillment workflows, visit our consumer cart and execute a checkout order!
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
