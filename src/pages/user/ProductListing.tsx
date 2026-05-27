/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link as RouterLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Star, SlidersHorizontal, Heart, ShoppingCart, Info, Search, RotateCcw } from 'lucide-react';

export const ProductListing: React.FC = () => {
  const { products, categories, toggleWishlist, isWishlisted, addToCart } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const urlCategory = searchParams.get('category') || 'all';
  const urlSearch = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [searchQuery, setSearchQuery] = useState(urlSearch);

  // Read max price from products to set range dynamically
  const maxProductPrice = products.reduce((max, p) => (p.price > max ? p.price : max), 2000);
  const [priceRange, setPriceRange] = useState(maxProductPrice);
  const [sortBy, setSortBy] = useState('default');

  // Sync state with URL parameter changes
  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  // Handle resets
  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setPriceRange(maxProductPrice);
    setSortBy('default');
    setSearchParams({});
  };

  // Perform multi-filter compilation
  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = p.price <= priceRange;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Perform sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default/unsorted
  });

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Header Ribbon */}
        <div className="border-b border-[#222222] pb-6 mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3.5xl font-serif font-medium text-stone-900 tracking-tight">
              Aesthetic Furniture Catalog
            </h2>
            <p className="text-xs text-stone-400 font-mono mt-1">
              Showing {sortedProducts.length} of {products.length} products
            </p>
          </div>
          
          {/* Quick Sort Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-500 font-mono">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#161616] border border-[#222222] rounded-lg text-xs font-semibold py-2 px-3 text-[#D1D1D1] focus:outline-none focus:ring-1 focus:ring-[#C5A059] cursor-pointer"
            >
              <option value="default">Default Catalog Arrangement</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: Highest First</option>
            </select>
          </div>
        </div>

        {/* Master layout with Filter Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Filters Sidebar */}
          <aside className="bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-8 sticky top-28 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#222222] pb-3">
              <div className="flex items-center gap-2 font-serif font-semibold text-[#EAEAEA] text-sm">
                <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
                <span>Filters Board</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-mono font-bold text-[#C5A059] hover:text-[#D8B772] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Keyword Search Filter */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                Filter Search
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Type to filter..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value) {
                      setSearchParams({ category: activeCategory, search: e.target.value });
                    } else {
                      setSearchParams({ category: activeCategory });
                    }
                  }}
                  className="w-full bg-[#0D0D0D] border border-[#222222] text-xs text-white py-2.5 pl-3 pr-8 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                />
                <Search className="w-3.5 h-3.5 text-stone-500 absolute right-3" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-3">
              <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                Categories
              </label>
              <div className="flex flex-col gap-1.5 text-sm">
                <button
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchParams(searchQuery ? { search: searchQuery } : {});
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
                    activeCategory === 'all'
                      ? 'bg-[#C5A059] text-black shadow-sm'
                      : 'text-[#D1D1D1] bg-[#0D0D0D]/40 hover:bg-[#0D0D0D] border border-[#222222]'
                  }`}
                >
                  All Rooms
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchParams(searchQuery ? { category: cat.id, search: searchQuery } : { category: cat.id });
                    }}
                    className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition flex justify-between items-center ${
                      activeCategory === cat.id
                        ? 'bg-[#C5A059] text-black shadow-sm font-bold'
                        : 'text-[#D1D1D1] bg-[#0D0D0D]/40 hover:bg-[#0D0D0D] border border-[#222222]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-60 font-mono font-bold">
                      ({products.filter((p) => p.category === cat.id).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter  */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase font-mono font-semibold tracking-wider text-stone-500">
                  Maximum Price
                </label>
                <span className="text-xs font-semibold font-mono text-[#C5A059] bg-[#0D0D0D] border border-[#222222] px-2 py-0.5 rounded">
                  ${priceRange}
                </span>
              </div>
              <input
                type="range"
                min="100"
                max={maxProductPrice}
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1 bg-[#222222] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
              />
              <div className="flex items-center justify-between text-[10px] text-stone-500 font-mono">
                <span>$100</span>
                <span>${maxProductPrice}</span>
              </div>
            </div>

            {/* Premium Note */}
            <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#222222] text-[11px] leading-relaxed text-stone-500 font-light flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>Each design can be upholstered or carved in Smoked Walnut or Silver Wave marble on dynamic demand.</span>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-3">
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((p) => {
                  const discount = p.originalPrice
                    ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                    : null;

                  return (
                    <div
                      key={p.id}
                      className="bg-[#161616] rounded-2xl border border-[#222222] overflow-hidden shadow-sm group hover:shadow-md transition duration-300 flex flex-col h-full"
                    >
                      {/* Image Frame */}
                      <div className="relative h-56 sm:h-60 bg-stone-100 overflow-hidden shrink-0">
                        <RouterLink to={`/product/${p.id}`} className="block w-full h-full">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-full h-full object-cover object-center group-hover:scale-102 transition duration-550"
                          />
                        </RouterLink>

                        {discount && (
                          <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold font-mono py-1 px-2 rounded-full uppercase z-20 shadow">
                            -{discount}%
                          </span>
                        )}

                        {p.stock === 0 && (
                          <span className="absolute inset-0 bg-[#0D0D0D]/85 backdrop-blur-xs flex items-center justify-center text-xs font-semibold text-stone-700 z-10 font-mono">
                            STOCK SOLD OUT
                          </span>
                        )}

                        {p.stock > 0 && p.stock <= 3 && (
                          <span className="absolute top-4 right-4 bg-[#C5A059] text-black text-[10px] font-bold font-mono py-1 px-2 rounded-lg z-20 shadow">
                            {p.stock} REMAINING
                          </span>
                        )}

                        {/* Floating Action */}
                        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition duration-300 z-20">
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="p-2 sm:p-2.5 bg-[#0D0D0D] border border-[#222222] text-[#D1D1D1] hover:text-[#C5A059] hover:bg-[#161616] rounded-full shadow-lg transition"
                            title="Add Wishlist"
                          >
                            <Heart
                              className={`w-4 h-4 ${isWishlisted(p.id) ? 'fill-[#C5A059] text-[#C5A059]' : ''}`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Details Meta */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono capitalize">
                            <span>{p.category}</span>
                            <div className="flex items-center gap-0.5 text-[#C5A059] font-sans">
                              <Star className="w-3 h-3 fill-[#C5A059]" />
                              <span className="font-semibold text-stone-700">{p.rating}</span>
                            </div>
                          </div>

                          <RouterLink
                             to={`/product/${p.id}`}
                             className="block font-serif font-semibold text-stone-800 hover:text-[#C5A059] transition text-sm sm:text-base leading-tight line-clamp-1"
                          >
                            {p.name}
                          </RouterLink>

                          <p className="text-[11px] text-[#A2A2A2] font-light leading-relaxed line-clamp-2">
                            {p.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-5 pt-3.5 border-t border-[#222222]">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm sm:text-base font-semibold text-[#C5A059] font-mono">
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
                            className="flex items-center gap-1 bg-[#C5A059] border border-[#C5A059] hover:bg-[#D8B772] hover:border-[#D8B772] text-black rounded-full p-2 hover:px-4 text-[11px] font-bold transition-all shrink-0 cursor-pointer disabled:bg-[#333333] disabled:border-[#333333] disabled:text-[#666666] disabled:cursor-not-allowed"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span className="hidden group-hover:block transition duration-200">Add to Cart</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#161616] rounded-2xl border border-[#222222] p-16 text-center max-w-xl mx-auto space-y-4">
                <SlidersHorizontal className="w-12 h-12 text-[#C5A059] mx-auto" />
                <h3 className="text-lg font-serif font-semibold text-[#FFFFFF]">
                  No furniture match found
                </h3>
                <p className="text-sm text-stone-500 font-light max-w-sm mx-auto">
                  Try refining your search text, shifting the maximum pricing sliding threshold, or exploring different architectural categories.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#C5A059] hover:bg-[#D8B772] text-black font-bold text-xs py-2.5 px-6 rounded-lg transition"
                >
                  Clear Dynamic Filters
                </button>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
