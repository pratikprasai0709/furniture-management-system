/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from '../../components/AdminSidebar';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Users as UsersIcon, 
  Warehouse, 
  ShoppingBag, 
  DollarSign, 
  ArrowUpRight, 
  ChevronRight,
  TrendingUp,
  Clock,
  MapPin
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { products, orders, users } = useApp();

  // Dynamic calculations
  const totalUsersCount = users.length;
  const totalProductsCount = products.length;
  const totalOrdersCount = orders.length;

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  // Compute category item distribution for rendering a custom metric bar
  const sofasCount = products.filter((p) => p.category === 'sofas').length;
  const chairsCount = products.filter((p) => p.category === 'chairs').length;
  const tablesCount = products.filter((p) => p.category === 'tables').length;
  const bedsCount = products.filter((p) => p.category === 'beds').length;
  const lightingCount = products.filter((p) => p.category === 'lighting').length;

  const totalInvCount = sofasCount + chairsCount + tablesCount + bedsCount + lightingCount;

  // Recent 4 Orders
  const recentOrders = orders.slice(0, 4);

  // Stats Card definitions
  const stats = [
    {
      label: 'Lifetime Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+14.2% versus April',
      icon: DollarSign,
      color: 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/40',
    },
    {
      label: 'Logistics Orders Placed',
      value: totalOrdersCount.toString(),
      change: 'Synced real-time',
      icon: ShoppingBag,
      color: 'bg-blue-950/40 text-blue-400 border border-blue-900/40',
    },
    {
      label: 'Inventory Active Models',
      value: totalProductsCount.toString(),
      change: 'Across 5 room categories',
      icon: Warehouse,
      color: 'bg-amber-950/40 text-[#C5A059] border border-amber-900/40',
    },
    {
      label: 'Registered Customers',
      value: totalUsersCount.toString(),
      change: '2 administrators authorized',
      icon: UsersIcon,
      color: 'bg-[#0D0D0D] text-stone-400 border border-[#222222]',
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <AdminNavbar title="System Analytical Overview" />

        <main className="p-6 sm:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* Top Analytical cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-[#161616] border border-[#222222] rounded-2xl p-6 shadow-sm flex items-center justify-between">
                  <div className="space-y-2">
                    <span className="text-xs font-serif font-medium text-stone-400 capitalize">{stat.label}</span>
                    <h3 className="text-2xl font-bold text-[#C5A059] font-mono tracking-tight">{stat.value}</h3>
                    <p className="text-[10px] text-stone-500 font-light">{stat.change}</p>
                  </div>
                  <div className={`p-4 rounded-xl ${stat.color} shrink-0 shadow-inner`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Graphical Analytics (SVG custom responsive charts) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Sales performance custom bar chart */}
            <div className="lg:col-span-8 bg-[#161616] border border-[#222222] p-6 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#222222] pb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#C5A059]" />
                  <h4 className="font-serif font-semibold text-white text-sm">
                    Sales Revenue Metrics (Calculated Daily Vectors)
                  </h4>
                </div>
                <span className="text-[10px] bg-[#0D0D0D] text-[#C5A059] border border-[#222222] font-mono py-1 px-3 rounded-full font-bold">
                  FY 2026 AUDITED
                </span>
              </div>

              {/* Responsive SVG bar charts heights representing revenue */}
              <div className="h-64 flex items-end gap-3 pt-6 min-w-full font-mono select-none">
                
                {/* Jan */}
                <div className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[9px] text-stone-500 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">$12.4K</div>
                  <div className="w-full bg-[#222222] group-hover:bg-[#C5A059] transition rounded-t-lg h-[40%] cursor-pointer mt-1"></div>
                  <span className="text-[10px] text-stone-400 font-medium">Jan</span>
                </div>
                
                {/* Feb */}
                <div className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[9px] text-stone-500 opacity-0 group-hover:opacity-100 transition">$18.1K</div>
                  <div className="w-full bg-[#222222] group-hover:bg-[#C5A059] transition rounded-t-lg h-[55%] cursor-pointer mt-1"></div>
                  <span className="text-[10px] text-stone-400 font-medium font-sans">Feb</span>
                </div>

                {/* Mar */}
                <div className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[9px] text-stone-500 opacity-0 group-hover:opacity-100 transition">$21.0K</div>
                  <div className="w-full bg-[#222222] group-hover:bg-[#C5A059] transition rounded-t-lg h-[70%] cursor-pointer mt-1"></div>
                  <span className="text-[10px] text-stone-400 font-medium font-sans">Mar</span>
                </div>

                {/* Apr */}
                <div className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[9px] text-stone-500 opacity-0 group-hover:opacity-100 transition">$14.5K</div>
                  <div className="w-full bg-[#222222] group-hover:bg-[#C5A059] transition rounded-t-lg h-[45%] cursor-pointer mt-1"></div>
                  <span className="text-[10px] text-stone-400 font-medium font-sans">Apr</span>
                </div>

                {/* May Active (Combines Total Orders + static starting point) */}
                <div className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[9px] text-[#C5A059] font-bold group-hover:opacity-100 font-mono">
                    ${(3000 + totalRevenue).toLocaleString()}
                  </div>
                  <div className="w-full bg-[#C5A059] group-hover:bg-[#D8B772] transition rounded-t-lg h-[86%] cursor-pointer mt-1 relative shadow">
                    <div className="absolute inset-x-0 bottom-0 bg-stone-900/10 h-1/2"></div>
                  </div>
                  <span className="text-[10px] text-[#C5A059] font-bold font-sans">May Active</span>
                </div>

              </div>
              
              <div className="flex items-center gap-2 text-xs text-stone-400 bg-[#0D0D0D] rounded-xl p-3 border border-[#222222]">
                <span>💡</span>
                <span>The system compiled <strong>May Active</strong> totals with <strong>${totalRevenue.toLocaleString()}</strong> placed directly in local storefront loops.</span>
              </div>
            </div>

            {/* Collection distributions */}
            <div className="lg:col-span-4 bg-[#161616] border border-[#222222] p-6 rounded-2xl shadow-sm space-y-6 flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-semibold text-white text-sm border-b border-[#222222] pb-4">
                  Collection Allocation (%)
                </h4>

                <div className="space-y-4 pt-4 font-sans text-xs">
                  
                  {/* Sofas */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-stone-400 font-medium">Sofas & Lounging</span>
                      <span className="font-semibold text-white">{sofasCount} models</span>
                    </div>
                    <div className="w-full bg-[#0D0D0D] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#C5A059] h-full rounded-full" style={{ width: `${(sofasCount / totalInvCount) * 100}%` }}></div>
                    </div>
                  </div>

                  {/* Chairs */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-stone-400 font-medium">Chairs & Accents</span>
                      <span className="font-semibold text-white">{chairsCount} models</span>
                    </div>
                    <div className="w-full bg-[#0D0D0D] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-stone-500 h-full rounded-full" style={{ width: `${(chairsCount / totalInvCount) * 100}%` }}></div>
                    </div>
                  </div>

                  {/* Tables */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-stone-400 font-medium">Dining & Coffee Tables</span>
                      <span className="font-semibold text-white">{tablesCount} models</span>
                    </div>
                    <div className="w-full bg-[#0D0D0D] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${(tablesCount / totalInvCount) * 100}%` }}></div>
                    </div>
                  </div>

                  {/* Beds */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-stone-400 font-medium">Floating Beds</span>
                      <span className="font-semibold text-white">{bedsCount} models</span>
                    </div>
                    <div className="w-full bg-[#0D0D0D] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(bedsCount / totalInvCount) * 100}%` }}></div>
                    </div>
                  </div>

                  {/* Lighting */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-stone-400 font-medium">Modern Lighting</span>
                      <span className="font-semibold text-white">{lightingCount} models</span>
                    </div>
                    <div className="w-full bg-[#0D0D0D] rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(lightingCount / totalInvCount) * 100}%` }}></div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="text-[10px] text-center text-stone-500 tracking-wider uppercase font-mono border-t border-[#222222] pt-3">
                Distribution synced dynamically
              </div>
            </div>

          </div>

          {/* Bottom Table: Recent Orders */}
          <div className="bg-[#161616] border border-[#222222] rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4">
              <h4 className="font-serif font-semibold text-white text-sm">
                Most Recent Placed Arrangements
              </h4>
              <RouterLink
                to="/admin/orders"
                className="text-xs font-semibold text-[#C5A059] hover:underline flex items-center gap-1 transition-colors"
              >
                <span>Navigate Order Console</span>
                <ChevronRight className="w-4 h-4" />
              </RouterLink>
            </div>

            {recentOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-400 border-collapse select-none">
                  <thead>
                    <tr className="border-b border-[#222222] font-mono text-stone-500 font-semibold uppercase">
                      <th className="py-3 px-4">Arrangement Num</th>
                      <th className="py-3 px-4">Recipient Name</th>
                      <th className="py-3 px-4">Date Placed</th>
                      <th className="py-3 px-4">Checkout Total</th>
                      <th className="py-3 px-4">Payment Log</th>
                      <th className="py-3 px-4">Status Badges</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222222]">
                    {recentOrders.map((order) => {
                      const isPending = order.status === 'Pending';
                      const isShipped = order.status === 'Shipped';
                      const isDelivered = order.status === 'Delivered';

                      return (
                        <tr key={order.id} className="hover:bg-[#0D0D0D]/40 transition">
                          <td className="py-3.5 px-4 font-mono font-bold text-white">{order.id}</td>
                          <td className="py-3.5 px-4 font-medium text-stone-200">{order.customerName}</td>
                          <td className="py-3.5 px-4 font-mono text-stone-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3.5 px-4 font-mono font-semibold text-[#C5A059]">${order.totalAmount}</td>
                          <td className="py-3.5 px-4 uppercase text-[10px] font-bold tracking-wider">{order.paymentMethod}</td>
                          <td className="py-3.5 px-4">
                            {isPending && (
                              <span className="bg-amber-950/40 text-amber-500 border border-amber-500/30 text-[10px] font-bold font-mono py-0.5 px-2 rounded">
                                Pending
                              </span>
                            )}
                            {isShipped && (
                              <span className="bg-blue-950/40 text-blue-400 border border-blue-500/30 text-[10px] font-bold font-mono py-0.5 px-2 rounded">
                                Shipped
                              </span>
                            )}
                            {isDelivered && (
                              <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold font-mono py-0.5 px-2 rounded">
                                Delivered
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-10 text-stone-500 font-light text-sm">
                No active orders record captured. Build a purchase through guest checkout screens!
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
};
