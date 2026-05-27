/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Inbox, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="brand-footer" className="bg-[#070707] text-[#D1D1D1] border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#C5A059] tracking-widest uppercase">
              Aurelia Studio
            </h3>
            <p className="text-sm text-stone-500 leading-relaxed font-light">
              Crafting architectural furniture and serene interior environments. Our creations merge natural Italian stone, premium boucle weave, and Scandinavian walnut timbers.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-stone-500 font-mono">
              Designed with pride for elite contemporary layouts.
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-white tracking-widest mb-6">
              Shop Collections
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/shop?category=sofas" className="text-stone-400 hover:text-white transition">Sofas & Lounge</Link>
              </li>
              <li>
                <Link to="/shop?category=chairs" className="text-stone-400 hover:text-white transition">Accent Chairs</Link>
              </li>
              <li>
                <Link to="/shop?category=tables" className="text-stone-400 hover:text-white transition">Dining Tables</Link>
              </li>
              <li>
                <Link to="/shop?category=beds" className="text-stone-400 hover:text-white transition">Floating Beds</Link>
              </li>
              <li>
                <Link to="/shop?category=lighting" className="text-stone-400 hover:text-white transition">Designer Lighting</Link>
              </li>
            </ul>
          </div>

          {/* Customer support */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-white tracking-widest mb-6">
              Services & Info
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/profile" className="text-stone-400 hover:text-white transition">Track Order</Link>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white cursor-pointer transition">Bespoke Customization</span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white cursor-pointer transition">Material Care Guide</span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white cursor-pointer transition">Trade Discounts Program</span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white cursor-pointer transition text-yellow-500 font-medium">✨ Admin Dashboard</span>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-white tracking-widest mb-6">
              Contact & Studio
            </h4>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-stone-500 shrink-0 mt-1" />
                <span>Kapan Studio & Gallery,<br />Kathmandu 44600, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                <span>+977 (1) 4821-229</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                <span>studio@aureliadesign.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#222222] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 font-mono gap-4">
          <div>
            &copy; {new Date().getFullYear()} Aurelia Ltd. Architectural seating and stone products.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for exquisite living.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
