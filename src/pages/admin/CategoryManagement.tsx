/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from '../../components/AdminSidebar';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Category } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export const CategoryManagement: React.FC = () => {
  const { categories, products, addCategory, editCategory, deleteCategory, showToast } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [targetCategory, setTargetCategory] = useState<Category | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  const handleOpenAdd = () => {
    setEditMode(false);
    setTargetCategory(null);
    setName('');
    setImage('https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80');
    setDescription('');
    setModalOpen(true);
  };

  const handleOpenEdit = (c: Category) => {
    setEditMode(true);
    setTargetCategory(c);
    setName(c.name);
    setImage(c.image);
    setDescription(c.description || '');
    setModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Category name is required.', 'error');
      return;
    }

    const payload = {
      name: name.trim(),
      image: image.trim() || 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80',
      description: description.trim(),
    };

    if (editMode && targetCategory) {
      editCategory(targetCategory.id, payload);
    } else {
      addCategory(payload);
    }

    setModalOpen(false);
  };

  const handleDeleteClick = (id: string) => {
    const usage = products.filter((p) => p.category === id).length;
    if (usage > 0) {
      showToast(`Cannot delete! Category currently holds ${usage} active furniture models. Reassign them first.`, 'error');
      return;
    }

    if (window.confirm('Confirm deleting this room category partition?')) {
      deleteCategory(id);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <AdminNavbar title="Category Room Management" />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Section banner */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-4 border-b border-stone-200 pb-5">
            <div>
              <p className="text-[10px] text-amber-600 font-mono tracking-widest font-bold uppercase">
                Aesthetic Room partitions
              </p>
              <h2 className="text-xl font-display font-medium text-stone-900 tracking-tight mt-0.5">
                Manage Collections & Categories
              </h2>
            </div>

            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-850 px-4 py-2.5 rounded-xl text-white text-xs font-semibold uppercase tracking-wider transition cursor-pointer self-start shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Bedroom or Living Category</span>
            </button>
          </div>

          {/* Table list categories */}
          <div className="bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm">
            <div className="overflow-x-auto text-left">
              <table className="w-full text-left text-xs text-stone-605 border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-stone-50/50 border-b border-stone-100 font-mono text-stone-400 font-semibold uppercase">
                    <th className="py-3 px-4 w-16">Preview</th>
                    <th className="py-3 px-4">Category Slug ID</th>
                    <th className="py-3 px-4">Title label</th>
                    <th className="py-3 px-4">Curator Description summary</th>
                    <th className="py-3 px-4 text-center">Models count</th>
                    <th className="py-3 px-4 text-right">Row Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {categories.map((cat) => {
                    const catalogUsageCount = products.filter((p) => p.category === cat.id).length;
                    return (
                      <tr key={cat.id} className="hover:bg-stone-50/50 transition duration-150">
                        <td className="py-3 px-4">
                          <div className="w-12 h-12 bg-stone-100 border border-stone-150 rounded-lg overflow-hidden shrink-0">
                            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-stone-850">
                          {cat.id}
                        </td>
                        <td className="py-3 px-4 font-semibold text-stone-900">
                          {cat.name}
                        </td>
                        <td className="py-3 px-4 max-w-sm overflow-hidden text-ellipsis whitespace-nowrap text-stone-450 font-light">
                          {cat.description || 'No custom details cataloged.'}
                        </td>
                        <td className="py-3 px-4 text-center font-semibold font-mono text-stone-850">
                          {catalogUsageCount} Products
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEdit(cat)}
                              className="p-1.5 bg-stone-50 border border-stone-200/50 hover:bg-stone-150 rounded-lg text-stone-600 transition cursor-pointer"
                              title="Update description values"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(cat.id)}
                              className="p-1.5 bg-rose-50 border border-rose-250/50 hover:bg-rose-100 rounded-lg text-rose-600 transition cursor-pointer"
                              title="Delete category"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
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

      {/* Categories modal fields form */}
      {modalOpen && (
        <div id="category-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border border-stone-200 max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-display font-semibold text-stone-900">
                {editMode ? 'Edit curation room values' : 'Add custom collection Room'}
              </h3>
              <p className="text-xs text-stone-450 mt-1">
                Room paths are registered with clean identifier routes automatically.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label className="uppercase font-mono font-semibold text-stone-505">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dining Sets"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2.5 px-3 focus:outline-none focus:bg-white text-stone-850"
                />
              </div>

              {/* Image Unsplash */}
              <div className="space-y-1.5">
                <label className="uppercase font-mono font-semibold text-stone-505">
                  Collection Cover image URL
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2.5 px-3 focus:outline-none focus:bg-white font-mono"
                />
              </div>

              {/* Description summary */}
              <div className="space-y-1.5">
                <label className="uppercase font-mono font-semibold text-stone-505">
                  Summary Curator Detail
                </label>
                <textarea
                  rows={3}
                  placeholder="Inscribe a paragraph representation of the items within this section..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg py-2.5 px-3 focus:outline-none focus:bg-white resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="flex justify-end gap-2 pt-5 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-stone-220 rounded-lg text-stone-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-stone-900 border border-stone-900 hover:bg-stone-850 text-white font-semibold rounded-lg px-5 py-2 transition cursor-pointer"
                >
                  Confirm coordinates
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
