/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate as useNav, Link as RouterLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Search, Heart, Star, ShoppingCart, ArrowRight, ArrowRightLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, categories, toggleWishlist, isWishlisted, addToCart } = useApp();
  const navigate = useNav();
  const [searchVal, setSearchVal] = useState('');

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden bg-stone-900 text-white">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
            alt="Warm luxurious living room"
            className="w-full h-full object-cover object-center opacity-45 transform scale-102 transition duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-bold bg-[#C5A059]/10 px-3 py-1.5 rounded-full border border-[#C5A059]/20">
              New Era Of Luxury
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif font-light tracking-tight leading-none text-white">
              Architectural <strong className="font-semibold block text-[#C5A059] mt-2">Space & Serenity</strong>
            </h1>
            <p className="text-sm sm:text-base text-[#D1D1D1] font-light leading-relaxed max-w-lg">
              Curated shapes, Solid Travertine stone blocks, and premium textured bouclé fabrics designed to orchestrate quiet, elegant luxury in modern residential layouts.
            </p>

            {/* In-hero Search bar */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-[#161616]/60 backdrop-blur-md rounded-full p-1.5 max-w-md border border-[#222222] shadow-lg">
              <input
                type="text"
                placeholder="Search sofas, oak beds, brass lamps..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="flex-1 bg-transparent px-4 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#C5A059] hover:bg-[#D8B772] text-black rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </form>

            <div className="pt-4 flex items-center gap-6">
              <RouterLink
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D8B772] text-black px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition shadow-lg"
              >
                <span>Browse Catalog</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </RouterLink>
              <RouterLink
                to="/admin"
                className="text-[#D1D1D1] hover:text-[#C5A059] text-xs font-semibold tracking-wider uppercase underline underline-offset-4"
              >
                Admin Management ➔
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      {/* Category Explorer Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase mb-1">
              Curated Categories
            </p>
            <h2 className="text-2xl sm:text-3.5xl font-serif font-medium text-stone-900 tracking-tight">
              Aesthetic Architectural Rooms
            </h2>
          </div>
          <RouterLink
            to="/shop"
            className="group flex items-center gap-1.5 text-sm font-semibold text-[#C5A059] hover:text-[#D8B772] transition mt-4 md:mt-0"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
          </RouterLink>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <RouterLink
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300 bg-[#161616] border border-[#222222] block"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent z-10"></div>
              <div className="absolute bottom-5 left-5 right-5 z-20">
                <h3 className="text-sm font-display font-semibold text-white tracking-wide uppercase">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-stone-300 mt-1 font-light overflow-hidden text-ellipsis whitespace-nowrap">
                  {cat.description || 'Discover modern custom configurations.'}
                </p>
              </div>
            </RouterLink>
          ))}
        </div>
      </section>

      {/* Featured Furniture Collection */}
      <section className="bg-[#090909] py-20 w-full border-y border-[#181818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase mb-1">
                Selected Signature Designs
              </p>
              <h2 className="text-2xl sm:text-3.5xl font-serif font-medium text-stone-900 tracking-tight">
                Living Highlights
              </h2>
            </div>
            <span className="text-xs text-stone-400 font-mono max-w-xs mt-2 md:mt-0 md:text-right">
              Meticulously selected pieces reflecting contemporary design elegance.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((p) => {
                const discount = p.originalPrice
                  ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                  : null;

                return (
                  <div
                    key={p.id}
                    className="bg-[#161616] rounded-2xl border border-[#222222] overflow-hidden shadow-sm group hover:shadow-md transition duration-300 flex flex-col h-full"
                  >
                    {/* Image Area */}
                    <div className="relative h-64 bg-stone-100 overflow-hidden shrink-0">
                      <RouterLink to={`/product/${p.id}`} className="block w-full h-full">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover object-center group-hover:scale-102 transition duration-500"
                        />
                      </RouterLink>
                      
                      {/* Discount Label */}
                      {discount && (
                        <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold font-mono py-1 px-2 rounded-full uppercase tracking-wider z-20 shadow">
                          -{discount}%
                        </span>
                      )}

                      {/* Stock Warning */}
                      {p.stock === 0 && (
                        <span className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center text-xs font-semibold text-stone-800 z-10 font-mono">
                          OUT OF STOCK
                        </span>
                      )}

                      {p.stock > 0 && p.stock <= 3 && (
                        <span className="absolute top-4 right-4 bg-amber-500 text-stone-950 text-[10px] font-bold font-mono py-1 px-2 rounded-md z-20">
                          {p.stock} LEFT
                        </span>
                      )}

                      {/* Floating actions */}
                      <div className="absolute bottom-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition duration-300 z-20">
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="p-2 sm:p-2.5 bg-[#0D0D0D] border border-[#222222] text-[#D1D1D1] hover:text-[#C5A059] hover:bg-[#161616] rounded-full shadow-lg transition"
                          title="Wishlist toggle"
                        >
                          <Heart
                            className={`w-4 h-4 ${isWishlisted(p.id) ? 'fill-[#C5A059] text-[#C5A059]' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-[#A2A2A2] font-mono capitalize">
                          <span>{p.category}</span>
                          <div className="flex items-center gap-0.5 text-[#C5A059] font-sans">
                            <Star className="w-3 h-3 fill-[#C5A059]" />
                            <span className="font-semibold text-stone-700">{p.rating}</span>
                          </div>
                        </div>

                        <RouterLink
                          to={`/product/${p.id}`}
                          className="block font-serif font-semibold text-stone-800 hover:text-[#C5A059] transition text-sm sm:text-base leading-snug line-clamp-1"
                        >
                          {p.name}
                        </RouterLink>

                        <p className="text-xs text-stone-500 font-light line-clamp-2 leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#222222]">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-semibold text-[#C5A059] font-mono">
                            ${p.price}
                          </span>
                          {p.originalPrice && (
                            <span className="text-xs line-through text-[#666666] font-mono">
                              ${p.originalPrice}
                            </span>
                          )}
                        </div>

                        <button
                          disabled={p.stock === 0}
                          onClick={() => addToCart(p, 1, p.specs.colors[0])}
                          className="flex items-center gap-1 bg-[#C5A059] border border-[#C5A059] hover:bg-[#D8B772] hover:border-[#D8B772] text-black rounded-full p-1.5 hover:px-3 text-xs font-bold transition-all shrink-0 cursor-pointer disabled:bg-[#333333] disabled:border-[#333333] disabled:text-[#666666] disabled:cursor-not-allowed"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span className="hidden group-hover:block transition duration-200">Quick Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-4 text-center py-12 text-stone-500 font-light text-sm">
                No featured furniture items defined. Use the Admin Dashboard to add products!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Brand Aesthetic Callout (Editorial Promo) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] text-[#C5A059] font-mono tracking-widest font-bold uppercase block">
              The Wood & Texture Story
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-serif font-medium text-stone-900 leading-tight">
              Honest materials. <br />Handcrafted design.
            </h2>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              We collaborate with woodworkers and master stone masons to construct furniture frameworks that stand the test of generations. Each curve of our solid birch, white oak, and Italian travertine stone is meticulously hand-polished, bringing authentic warmth directly to your surface.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-6 text-left border-t border-[#222222]">
              <div>
                <span className="block text-xl font-semibold text-[#C5A059] font-mono">100%</span>
                <span className="text-xs text-stone-500 font-light mt-1 block">Organic Linseed Oils</span>
              </div>
              <div>
                <span className="block text-xl font-semibold text-[#C5A059] font-mono">Solid</span>
                <span className="text-xs text-stone-500 font-light mt-1 block">Stone Blocks Imported</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-80 rounded-3xl overflow-hidden shadow">
                <img
                  src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80"
                  alt="Fine joinery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-44 rounded-3xl overflow-hidden shadow">
                <img
                  src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80"
                  alt="Danish lamps"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-10">
              <div className="h-44 rounded-3xl overflow-hidden shadow">
                <img
                  src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80"
                  alt="Minimal low shelves"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-80 rounded-3xl overflow-hidden shadow bg-amber-100">
                <img
                  src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80"
                  alt="Molded chair"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
