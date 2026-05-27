/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  ArrowLeft, 
  Check, 
  ShieldCheck, 
  Box, 
  Sparkles, 
  Bookmark,
  ChevronRight
} from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, toggleWishlist, isWishlisted, addToCart } = useApp();

  // Find targeted product
  const product = products.find((p) => p.id === id);

  // Gallery active index state
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Settings
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedQty, setSelectedQty] = useState(1);

  // Initialize selected settings once product detail loads
  useEffect(() => {
    if (product) {
      setActiveImgIdx(0);
      setSelectedQty(1);
      if (product.specs.colors?.length > 0) {
        setSelectedColor(product.specs.colors[0]);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center py-24 text-center space-y-4">
          <Bookmark className="w-12 h-12 text-stone-300" />
          <h2 className="text-xl font-display font-semibold text-stone-900">
            Furniture design not found
          </h2>
          <p className="text-sm text-stone-550 max-w-sm">
            The requested model might have been retired by curators or removed from active catalog databases.
          </p>
          <RouterLink
            to="/shop"
            className="inline-flex items-center gap-1.5 align-middle bg-stone-900 text-white rounded-lg px-6 py-2.5 text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back to Catalog</span>
          </RouterLink>
        </main>
        <Footer />
      </div>
    );
  }

  const handleQtyIncrease = () => {
    if (selectedQty < product.stock) {
      setSelectedQty((p) => p + 1);
    }
  };

  const handleQtyDecrease = () => {
    if (selectedQty > 1) {
      setSelectedQty((p) => p - 1);
    }
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-[#161616]/40 py-3.5 border-b border-[#222222] text-[11px] text-stone-500 font-mono tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <RouterLink to="/" className="hover:text-[#C5A059] transition">Aurelia Home</RouterLink>
          <ChevronRight className="w-3 h-3" />
          <RouterLink to="/shop" className="hover:text-[#C5A059] transition">Furnitures</RouterLink>
          <ChevronRight className="w-3 h-3" />
          <RouterLink to={`/shop?category=${product.category}`} className="hover:text-[#C5A059] transition capitalize">{product.category}</RouterLink>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#D1D1D1] line-clamp-1">{product.name}</span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-500 hover:text-[#C5A059] mb-8 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Grid</span>
        </button>

        {/* Details core container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Multi-Image Gallery Side */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Primary Main Image Frame */}
            <div className="relative h-[480px] bg-[#161616] rounded-3xl overflow-hidden shadow-sm border border-[#222222]">
              <img
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition duration-500"
              />
              
              {discount && (
                <span className="absolute top-6 left-6 bg-red-655 text-white font-mono text-[10px] font-bold py-1 px-3 rounded-full uppercase shadow">
                  -{discount}% OFF
                </span>
              )}

              {product.stock === 0 && (
                <div className="absolute inset-0 bg-[#0D0D0D]/80 backdrop-blur-xs flex items-center justify-center">
                  <span className="text-base font-bold font-mono text-[#C5A059] bg-[#161616]/70 border border-[#222222] px-6 py-2 rounded-xl">
                    OUT OF STOCK
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-1 select-none">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 bg-[#161616] shrink-0 transition-all ${
                      activeImgIdx === idx ? 'border-[#C5A059] scale-95 shadow-md' : 'border-transparent hover:border-[#333333]'
                    }`}
                  >
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Specs Settings & Checkout Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 pb-6 border-b border-[#222222]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono bg-[#161616] text-[#C5A059] border border-[#222222] py-1 px-3 rounded-full font-bold">
                  {product.category} COLLECTION
                </span>
                
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                  <span className="font-semibold text-stone-350">{product.rating}</span>
                  <span className="text-stone-500 font-light">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="text-2.5xl sm:text-3.5xl font-serif font-medium text-[#FFFFFF] tracking-tight leading-tight">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl font-bold font-mono text-[#C5A059]">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm line-through text-stone-550 font-mono">${product.originalPrice}</span>
                )}
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">
                The Silhouette Details
              </h4>
              <p className="text-sm font-light leading-relaxed text-stone-500">
                {product.description}
              </p>
            </div>

            {/* Color Swatches selection */}
            {product.specs.colors?.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-baseline text-xs">
                  <span className="font-semibold uppercase tracking-wider text-stone-500 font-mono">
                    Select Material Hue
                  </span>
                  <span className="text-[#C5A059] font-medium font-sans">{selectedColor}</span>
                </div>
                
                <div className="flex gap-2.5">
                  {product.specs.colors.map((color) => {
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`text-xs py-2 px-4 rounded-full border font-semibold transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#C5A059] border-[#C5A059] text-black shadow font-bold'
                            : 'bg-[#161616] border-[#222222] text-[#D1D1D1] hover:border-[#C5A059]'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector & Checkout actions */}
            <div className="space-y-4 pt-4">
              <div className="flex gap-4 items-center">
                
                {/* Quantity adjustments */}
                <div className="flex flex-col gap-1.5 shrink-0">
                  <span className="text-[10px] uppercase font-mono font-semibold tracking-wider text-stone-500">
                    Quantity
                  </span>
                  <div className="flex items-center border border-[#222222] rounded-xl bg-[#0A0A0A] p-1">
                    <button
                      disabled={selectedQty <= 1 || product.stock === 0}
                      onClick={handleQtyDecrease}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#161616] text-[#D1D1D1] transition disabled:opacity-30 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-mono font-bold text-white text-xs">
                      {product.stock === 0 ? 0 : selectedQty}
                    </span>
                    <button
                      disabled={selectedQty >= product.stock || product.stock === 0}
                      onClick={handleQtyIncrease}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#161616] text-[#D1D1D1] transition disabled:opacity-30 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Stock availability details */}
                <div className="flex-1 flex flex-col justify-end text-xs pt-4">
                  {product.stock > 0 ? (
                    <div className="flex items-center gap-2.5 text-emerald-500 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span>Currently Available ({product.stock} units in stock)</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-rose-500 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                      <span>Sold Out. Join bespoke waitlist</span>
                    </div>
                  )}
                  <span className="text-[10px] text-stone-500 mt-1 font-mono">Ships within 2-3 business days.</span>
                </div>

              </div>

              {/* Master Buttons Row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                
                {/* Add to Cart button */}
                <button
                  disabled={product.stock === 0}
                  onClick={() => addToCart(product, selectedQty, selectedColor || product.specs.colors[0])}
                  className="flex-1 flex items-center justify-center gap-2.5 py-4 bg-[#C5A059] border border-[#C5A059] text-black rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-[#D8B772] hover:border-[#D8B772] transition cursor-pointer shadow disabled:bg-[#333333] disabled:border-[#333333] disabled:text-[#666666] disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Reserve & Add to Cart</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`border rounded-xl px-4 flex items-center justify-center transition duration-250 cursor-pointer shrink-0 ${
                    isWishlisted(product.id)
                      ? 'bg-[#C5A059]/15 border-[#C5A059]/40 text-[#C5A059]'
                      : 'bg-[#161616] border-[#222222] text-[#D1D1D1] hover:bg-[#0D0D0D]'
                  }`}
                  title="Toggle Wishlist saving"
                >
                  <Heart className={`w-[18px] h-[18px] ${isWishlisted(product.id) ? 'fill-[#C5A059] text-[#C5A059]' : ''}`} />
                </button>

              </div>
            </div>

            {/* Quality Seals Area */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#222222] pt-8 text-[11px] text-stone-500">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                <div>
                  <h5 className="font-semibold text-stone-350">5-Year Structural Guard</h5>
                  <p className="font-light leading-snug mt-0.5">Full structural warranty protecting wood frame joints.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Box className="w-5 h-5 text-[#C5A059] shrink-0" />
                <div>
                  <h5 className="font-semibold text-stone-350">Expert Secure Packing</h5>
                  <p className="font-light leading-snug mt-0.5">Heavy industrial box casing lined with structural foams.</p>
                </div>
              </div>
            </div>

            {/* SPECIFICATIONS TABLE */}
            <div className="bg-[#161616] rounded-2xl border border-[#222222] p-6 space-y-4 shadow-sm">
              <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#C5A059]">
                Architect Specifications
              </h3>
              
              <dl className="text-xs divide-y divide-[#222222]">
                <div className="py-2.5 grid grid-cols-4 col-span-4 items-center">
                  <dt className="text-stone-500 font-light col-span-1">Materials</dt>
                  <dd className="text-[#EAEAEA] font-medium col-span-3 text-right">{product.specs.material}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-4 col-span-4 items-center">
                  <dt className="text-stone-500 font-light col-span-1">Dimensions</dt>
                  <dd className="text-[#EAEAEA] font-mono col-span-3 text-right">{product.specs.dimensions}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-4 col-span-4 items-center">
                  <dt className="text-stone-500 font-light col-span-1">Weight</dt>
                  <dd className="text-[#EAEAEA] font-mono col-span-3 text-right">{product.specs.weight}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-4 col-span-4 items-center">
                  <dt className="text-stone-500 font-light col-span-1">Assembly</dt>
                  <dd className="text-[#EAEAEA] font-medium col-span-3 text-right">
                    {product.specs.assemblyRequired ? 'Required (manual tools included)' : 'Not Required (Delivered fully built)'}
                  </dd>
                </div>
              </dl>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
