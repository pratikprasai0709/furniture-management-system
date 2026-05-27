/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { ShieldCheck, UserCheck, Key, Mail, UserPlus, Info } from 'lucide-react';

export const LoginRegister: React.FC = () => {
  const { addUser, loginUser, showToast, currentUser } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Login variables
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register variables
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');

  // Auto direct if already signed in
  React.useEffect(() => {
    if (currentUser && currentUser.email !== 'pratikprasai667@gmail.com') {
      // Don't auto-redirect admin u1, but redirect other guests once signed
      navigate('/profile');
    }
  }, [currentUser, navigate]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!loginEmail.trim()) {
      showToast('Please type your registration email.', 'error');
      return;
    }
    if (!loginPassword || loginPassword.length < 4) {
      showToast('Password must be at least 4 characters.', 'error');
      return;
    }

    const success = loginUser(loginEmail.trim());
    if (success) {
      if (loginEmail.trim().toLowerCase().includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/profile');
      }
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!registerName.trim()) {
      showToast('Full Name is required.', 'error');
      return;
    }
    if (!registerEmail.trim() || !registerEmail.includes('@')) {
      showToast('Specify a valid email address.', 'error');
      return;
    }
    if (!registerPassword || registerPassword.length < 5) {
      showToast('Security passcode must be at least 5 character dimensions.', 'error');
      return;
    }

    addUser(registerName.trim(), registerEmail.trim());
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-16 w-full">
        <div className="max-w-md w-full bg-[#161616] rounded-3xl border border-[#222222] shadow-sm overflow-hidden flex flex-col">
          
          {/* Header tabs toggle selector */}
          <div className="grid grid-cols-2 border-b border-[#222222] bg-[#0D0D0D] select-none">
            
            <button
              onClick={() => setActiveTab('login')}
              className={`py-4 text-center text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === 'login'
                  ? 'bg-[#161616] text-[#C5A059] border-b-2 border-[#C5A059] font-bold'
                  : 'text-stone-500 hover:bg-[#161616]/40 hover:text-[#C5A059]'
              }`}
            >
              Sign In Session
            </button>

            <button
              onClick={() => setActiveTab('register')}
              className={`py-4 text-center text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === 'register'
                  ? 'bg-[#161616] text-[#C5A059] border-b-2 border-[#C5A059] font-bold'
                  : 'text-stone-500 hover:bg-[#161616]/40 hover:text-[#C5A059]'
              }`}
            >
              Register Bio
            </button>

          </div>

          <div className="p-8 space-y-6">
            
            {/* Tab: LOGIN */}
            {activeTab === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-serif font-semibold text-white">
                    Aurelia Design Sign In
                  </h3>
                  <p className="text-xs text-stone-500 font-light max-w-xs mx-auto">
                    Sign in using any email, or use <strong>admin@example.com</strong> to jump instantly into the administration console!
                  </p>
                </div>

                {/* Email in */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#C5A059] font-bold" />
                    <span>Email Account Credentials</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. admin@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                {/* Pass in */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500 flex items-center gap-1">
                    <Key className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Security Passcode</span>
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold rounded-xl text-xs uppercase tracking-widest transition shadow-sm cursor-pointer mt-2"
                >
                  Confirm Sign In
                </button>
              </form>
            )}

            {/* Tab: REGISTER */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-serif font-semibold text-white">
                    Create Curated Account
                  </h3>
                  <p className="text-xs text-stone-500 font-light">
                    Join to maintain secure wishlists and view real-time architectural order history logs.
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500 flex items-center gap-1">
                    <UserPlus className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Recipient Full Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kenji Sato"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Active Email Account</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. kenji@example.com"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-550 flex items-center gap-1">
                    <Key className="w-3.5 h-3.5 text-stone-405" />
                    <span>Upholstery Security Key</span>
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Min 5 characters..."
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222222] rounded-lg text-xs py-3 px-3.5 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold rounded-xl text-xs uppercase tracking-widest transition shadow-sm cursor-pointer mt-2"
                >
                  Create Account
                </button>
              </form>
            )}

            {/* Quick Helper Banner */}
            <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#222222] flex items-start gap-2.5 text-[11px] leading-relaxed text-stone-500">
              <Info className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>We store account status locally. Unblocking, blocking, or creating customers in Admin Dashboard immediately updates credentials live!</span>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
