/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from '../../components/AdminSidebar';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Users as UsersIcon, ShieldCheck, Ban, CheckCircle2 } from 'lucide-react';

export const UserManagement: React.FC = () => {
  const { users, toggleBlockUser } = useApp();

  return (
    <div className="min-h-screen bg-stone-50 flex font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <AdminNavbar title="User Database Registry" />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b border-stone-200 pb-5 gap-4">
            <div>
              <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase">
                Customer registries
              </p>
              <h2 className="text-xl font-display font-medium text-stone-900 tracking-tight mt-0.5">
                Manage User Access Controls
              </h2>
            </div>

            <div className="text-xs text-stone-500 font-mono font-semibold">
              <span>Security Database Records: {users.length} profiles</span>
            </div>
          </div>

          {/* Users Table list */}
          <div className="bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm">
            <div className="overflow-x-auto text-left select-none">
              <table className="w-full text-left text-xs text-stone-605 border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-stone-50/50 border-b border-stone-100 font-mono text-stone-400 font-semibold uppercase">
                    <th className="py-3 px-4 w-12 text-center">Profile</th>
                    <th className="py-3 px-4">Identification Slug / name</th>
                    <th className="py-3 px-4">Primary Email Account</th>
                    <th className="py-3 px-4">Joined Date</th>
                    <th className="py-3 px-4">System Role Credentials</th>
                    <th className="py-3 px-4 text-center">Account Status Badge</th>
                    <th className="py-3 px-4 text-right">Restrict / Access Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-sans">
                  {users.map((u) => {
                    const isBlocked = u.blocked;
                    const isAdmin = u.role === 'admin';
                    
                    return (
                      <tr key={u.id} className="hover:bg-stone-50/50 transition">
                        
                        {/* Profile avatar letter */}
                        <td className="py-3.5 px-4 text-center">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs font-mono uppercase border shrink-0 ${
                            isAdmin 
                              ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' 
                              : isBlocked 
                                ? 'bg-rose-50 text-rose-600 border-rose-100' 
                                : 'bg-stone-105 text-stone-800 border-stone-200'
                          }`}>
                            {u.name.charAt(0)}
                          </div>
                        </td>

                        {/* ID Block */}
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-stone-900 text-xs sm:text-sm">{u.name}</div>
                          <div className="text-[10px] text-stone-400 font-mono mt-0.5">ID: {u.id}</div>
                        </td>

                        {/* Email */}
                        <td className="py-3.5 px-4 font-mono text-stone-705">
                          {u.email}
                        </td>

                        {/* Joined At */}
                        <td className="py-3.5 px-4 font-mono text-stone-500">
                          {new Date(u.joinedAt).toLocaleDateString()}
                        </td>

                        {/* Role Credentials info */}
                        <td className="py-3.5 px-4">
                          {isAdmin ? (
                            <span className="inline-flex items-center gap-1.5 text-xs text-amber-705 font-semibold font-sans">
                              <ShieldCheck className="w-4 h-4 text-amber-500" />
                              <span>Administrator ops</span>
                            </span>
                          ) : (
                            <span className="text-stone-505">Standard Client</span>
                          )}
                        </td>

                        {/* Block State indicator */}
                        <td className="py-3.5 px-4 text-center">
                          {isBlocked ? (
                            <span className="bg-red-50 text-red-700 text-[10px] font-bold py-0.5 px-2.5 rounded border border-red-200/50 uppercase font-mono">
                              🚫 BLOCKED
                            </span>
                          ) : (
                            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold py-0.5 px-2.5 rounded border border-emerald-200/50 uppercase font-mono">
                              ✓ Active
                            </span>
                          )}
                        </td>

                        {/* Controls Actions button */}
                        <td className="py-3.5 px-4 text-right">
                          {isAdmin ? (
                            <span className="text-[10px] font-mono text-stone-400 tracking-wider uppercase font-semibold pr-3 select-all">
                              ROOT PROTOCOL UNRESTRICTED
                            </span>
                          ) : (
                            <button
                              onClick={() => toggleBlockUser(u.id)}
                              className={`inline-flex items-center gap-1 text-xs font-semibold py-1.5 px-3.5 rounded-lg border transition cursor-pointer ${
                                isBlocked
                                  ? 'bg-emerald-100 hover:bg-emerald-150 border-emerald-200 text-emerald-800 shadow-sm'
                                  : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-705'
                              }`}
                              title={isBlocked ? 'Unlock access' : 'Lock credentials'}
                            >
                              {isBlocked ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                              <span>{isBlocked ? 'Authorize Access' : 'Revoke Access (Block)'}</span>
                            </button>
                          )}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
