/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from '../../components/AdminSidebar';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Product } from '../../types';
import { Edit2, Trash2, Plus, X, Star, Eye } from 'lucide-react';

export const ProductManagement: React.FC = () => {
  const { products, categories, addProduct, editProduct, deleteProduct, showToast } = useApp();

  // Modal active states
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [targetProduct, setTargetProduct] = useState<Product | null>(null);

  // Form Fields State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('sofas');
  const [price, setPrice] = useState(150);
  const [originalPrice, setOriginalPrice] = useState<number | ''>('');
  const [imageVal, setImageVal] = useState(''); // Main initial Image
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState(10);
  const [material, setMaterial] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [weight, setWeight] = useState('');
  const [assembly, setAssembly] = useState(false);
  const [colorsCsv, setColorsCsv] = useState('Natural Oak, Onyx Black');

  const handleOpenAdd = () => {
    setEditMode(false);
    setTargetProduct(null);
    setName('');
    setCategory(categories[0]?.id || 'sofas');
    setPrice(150);
    setOriginalPrice('');
    setImageVal('https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80');
    setDescription('');
    setStock(10);
    setMaterial('Premium Birch Wood, Steel Core Frame');
    setDimensions('180cm W x 85cm H');
    setWeight('15 kg');
    setAssembly(true);
    setColorsCsv('Natural Wood, Ebonized Charcoal');
    setModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditMode(true);
    setTargetProduct(p);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice || '');
    setImageVal(p.images[0] || '');
    setDescription(p.description);
    setStock(p.stock);
    setMaterial(p.specs.material || '');
    setDimensions(p.specs.dimensions || '');
    setWeight(p.specs.weight || '');
    setAssembly(p.specs.assemblyRequired || false);
    setColorsCsv(p.specs.colors?.join(', ') || '');
    setModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Product Title is required.', 'error');
      return;
    }
    if (price <= 0) {
      showToast('Please set a valid price.', 'error');
      return;
    }

    const payload = {
      name: name.trim(),
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      images: [imageVal.trim() || 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80'],
      description: description.trim() || 'No custom description defined.',
      rating: editMode && targetProduct ? targetProduct.rating : 4.5,
      reviewsCount: editMode && targetProduct ? targetProduct.reviewsCount : 5,
      stock: Number(stock),
      specs: {
        material: material.trim() || 'Solid Natural Wood, Birch Hardwood Core',
        dimensions: dimensions.trim() || '80cm H x 80cm W x 80cm D',
        weight: weight.trim() || '18 kg',
        assemblyRequired: assembly,
        colors: colorsCsv.split(',').map((c) => c.trim()).filter(Boolean),
      },
    };

    if (editMode && targetProduct) {
      editProduct(targetProduct.id, payload);
    } else {
      addProduct({ ...payload, featured: false });
    }

    setModalOpen(false);
  };

  const handleDeleteClick = (id: string) => {
    if (window.confirm('Do you confirm deleting this product from catalog databases?')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <AdminNavbar title="Product Catalog Management" />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Action trigger Header */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-4 border-b border-stone-200 pb-5">
            <div>
              <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase">
                Inventory Database Rows
              </p>
              <h2 className="text-xl font-display font-medium text-stone-900 tracking-tight mt-0.5">
                Manage Furniture Stock
              </h2>
            </div>

            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center justify-center gap-1.5 align-middle bg-stone-900 py-2.5 px-4 rounded-xl text-white text-xs font-semibold uppercase tracking-wider hover:bg-stone-850 transition cursor-pointer self-start shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Product</span>
            </button>
          </div>

          {/* Products Database Rows Table */}
          <div className="bg-white border border-stone-150/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-605 border-collapse">
                <thead>
                  <tr className="bg-stone-50/50 border-b border-stone-100 font-mono text-stone-400 font-semibold uppercase">
                    <th className="py-3 px-4 w-16">Image</th>
                    <th className="py-3 px-4">Title Spec</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price / Orig</th>
                    <th className="py-3 px-4 text-center">In Stock</th>
                    <th className="py-3 px-4 text-center">Reviews / Rating</th>
                    <th className="py-3 px-4 text-right">Row Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50/50 transition">
                      
                      {/* Thumbnail col */}
                      <td className="py-3 px-4">
                        <div className="w-12 h-12 rounded-lg bg-stone-100 overflow-hidden border border-stone-150 shadow-inner">
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                      </td>

                      {/* Title col */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-stone-900 text-xs sm:text-sm">{p.name}</div>
                        <div className="text-[10px] text-stone-400 font-mono select-all mt-0.5">ID: {p.id}</div>
                      </td>

                      {/* Category col */}
                      <td className="py-3 px-4 text-stone-705 font-medium capitalize font-mono text-[10px]">
                        {p.category}
                      </td>

                      {/* Price col */}
                      <td className="py-3 px-4 font-mono font-bold text-stone-800">
                        <span>${p.price}</span>
                        {p.originalPrice && (
                          <span className="text-[9px] line-through text-stone-400 font-light ml-1">${p.originalPrice}</span>
                        )}
                      </td>

                      {/* Stock col */}
                      <td className="py-3 px-4 text-center font-mono">
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                          p.stock === 0 
                            ? 'bg-rose-100 text-rose-700' 
                            : p.stock <= 3 
                              ? 'bg-amber-100 text-amber-700' 
                              : 'bg-emerald-50 text-emerald-800'
                        }`}>
                          {p.stock}
                        </span>
                      </td>

                      {/* Reviews rating */}
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1 font-mono hover:underline cursor-pointer">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                          <span className="font-semibold text-stone-800">{p.rating}</span>
                          <span className="text-[10px] text-stone-400">({p.reviewsCount})</span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 bg-stone-50 border border-stone-200/50 hover:bg-stone-100 rounded-lg text-stone-600 transition"
                            title="Edit metadata values"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(p.id)}
                            className="p-1.5 bg-rose-50 border border-rose-200/50 hover:bg-rose-100 rounded-lg text-rose-600 transition"
                            title="Delete row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

      {/* COMPACT MODIFIED SIDEBAR DRAWER MODAL (FURNITURES FORM BUILDER) */}
      {modalOpen && (
        <div id="product-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border border-stone-200 max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-display font-semibold text-stone-90 =">
                {editMode ? 'Edit Furniture Model values' : 'Introduce New Furniture Curations'}
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Set design coordinates carefully. Changes reflect on public fronts live instantly.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                {/* Title */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Product Title
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Category selectors */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Arrangement Room Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 focus:outline-none focus:bg-white cursor-pointer ml-0"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pricing Fields */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Active Catalog Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Original Strike Price ($) <span className="opacity-50">(optional discount tag)</span>
                  </label>
                  <input
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : '')}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Image URL link */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Lead Image Unsplash URL
                  </label>
                  <input
                    type="url"
                    required
                    value={imageVal}
                    onChange={(e) => setImageVal(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none focus:bg-white font-mono"
                  />
                </div>

                {/* Description input */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Curator Silhouette Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 focus:outline-none focus:bg-white resize-none"
                  />
                </div>

                {/* Stock capacity */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Stock Inventory Volume Quantity
                  </label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Specs: weight */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Net Weight (e.g. &apos;24 kg&apos;)
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none"
                  />
                </div>

                {/* Specs: material */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Core Base Wood / Stone Material Spec
                  </label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none"
                  />
                </div>

                {/* Specs: sizes */}
                <div className="space-y-1">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Framing Dimensions (e.g. &apos;180 W x 95 H&apos;)
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 pl-3 focus:outline-none"
                  />
                </div>

                {/* Spec Colors CSV */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="uppercase font-mono font-semibold text-stone-500">
                    Upholstery Colors <span className="text-stone-400 lowercase font-sans font-light">(Comma-separated values)</span>
                  </label>
                  <input
                    type="text"
                    value={colorsCsv}
                    onChange={(e) => setColorsCsv(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2 px-3 focus:outline-none focus:bg-white"
                  />

                  {/* Assembly Check state */}
                  <label className="flex items-center gap-2 pt-3 text-stone-650 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={assembly}
                      onChange={(e) => setAssembly(e.target.checked)}
                      className="w-4 h-4 rounded text-stone-900 focus:ring-stone-400 cursor-pointer accent-stone-800"
                    />
                    <span>Requires Manual Tool Assembly prior to installation?</span>
                  </label>
                </div>

              </div>

              {/* Submit CTA row */}
              <div className="flex justify-end gap-2 pt-6 border-t border-stone-100 text-xs">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 border border-stone-200 rounded-lg text-stone-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-stone-900 border border-stone-900 hover:bg-stone-850 text-white rounded-lg px-6 py-2.5 font-semibold transition cursor-pointer"
                >
                  {editMode ? 'Publish Updated values' : 'Publish to Catalog'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
