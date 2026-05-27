/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, Order, User, CartItem } from '../types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_USERS, INITIAL_ORDERS } from '../data/mockData';

// Toast Notification Type
export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  products: Product[];
  categories: Category[];
  orders: Order[];
  users: User[];
  currentUser: User | null;
  cart: CartItem[];
  wishlist: string[];
  toasts: Toast[];
  
  // Product management actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  editProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Category management actions
  addCategory: (category: Omit<Category, 'id' | 'slug'>) => void;
  editCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  // Order actions
  placeOrder: (orderData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'COD' | 'Card';
  }) => string; // returns generated order ID
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  
  // User management
  toggleBlockUser: (userId: string) => void;
  addUser: (name: string, email: string) => void;
  loginUser: (email: string) => boolean;
  logoutUser: () => void;
  
  // Cart operations
  addToCart: (product: Product, quantity: number, color: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateCartQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist operations
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  
  // Toast notifications
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial settings with localStorage fallback
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fms_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('fms_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('fms_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('fms_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('fms_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Admin by default to ease viewing, or u1
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('fms_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('fms_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('fms_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fms_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('fms_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fms_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('fms_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('fms_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('fms_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fms_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast controls
  const showToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product actions
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const id = 'p_' + Math.random().toString(36).substring(2, 9);
    const newProduct: Product = { ...productData, id };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`"${productData.name}" has been added to inventory`, 'success');
  };

  const editProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    // If name changes, show toast
    const currentProduct = products.find((p) => p.id === id);
    const updatedName = updatedFields.name || currentProduct?.name || 'Product';
    showToast(`"${updatedName}" has been updated`, 'success');
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`"${target?.name ?? 'Product'}" has been deleted`, 'error');
  };

  // Category actions
  const addCategory = (categoryData: Omit<Category, 'id' | 'slug'>) => {
    const id = categoryData.name.toLowerCase().replace(/\s+/g, '-');
    const slug = id;
    const newCategory: Category = { ...categoryData, id, slug };
    setCategories((prev) => [...prev, newCategory]);
    showToast(`Category "${categoryData.name}" added`, 'success');
  };

  const editCategory = (id: string, updatedFields: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast('Category updated successfully', 'success');
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category deleted', 'error');
  };

  // Placing an order
  const placeOrder = (form: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'COD' | 'Card';
  }) => {
    const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
    const totalAmount = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    
    const items = cart.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.images[0],
      selectedColor: item.selectedColor,
    }));

    const newOrder: Order = {
      id: orderId,
      ...form,
      items,
      totalAmount,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    
    // Deduct stock levels elegantly
    setProducts((currentProducts) =>
      currentProducts.map((p) => {
        const cartMatch = cart.find((item) => item.product.id === p.id);
        if (cartMatch) {
          const newStock = Math.max(0, p.stock - cartMatch.quantity);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );

    clearCart();
    showToast(`Order ${orderId} placed successfully!`, 'success');
    return orderId;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} status set to "${status}"`, 'success');
  };

  // User actions
  const toggleBlockUser = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const isNowBlocked = !u.blocked;
          showToast(`User "${u.name}" has been ${isNowBlocked ? 'blocked' : 'unblocked'}`, isNowBlocked ? 'error' : 'success');
          return { ...u, blocked: isNowBlocked };
        }
        return u;
      })
    );
  };

  const addUser = (name: string, email: string) => {
    // Check if user email already exists
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      showToast(`User with email "${email}" already registered`, 'error');
      return;
    }

    const id = 'u_' + Math.random().toString(36).substring(2, 9);
    const newUser: User = {
      id,
      name,
      email,
      role: 'user',
      blocked: false,
      joinedAt: new Date().toISOString()
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(`Welcome ${name}! Setup complete.`, 'success');
  };

  const loginUser = (email: string) => {
    const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!match) {
      // If user doesn't exist, create one dynamically for seamless flow
      const name = email.split('@')[0];
      const normalizedName = name.charAt(0).toUpperCase() + name.slice(1);
      const id = 'u_' + Math.random().toString(36).substring(2, 9);
      const guestUser: User = {
        id,
        name: normalizedName,
        email,
        role: email.includes('admin') ? 'admin' : 'user',
        blocked: false,
        joinedAt: new Date().toISOString()
      };
      setUsers((prev) => [...prev, guestUser]);
      setCurrentUser(guestUser);
      showToast(`Logged in successfully as guest: ${normalizedName}`, 'success');
      return true;
    }

    if (match.blocked) {
      showToast('This account has been restricted by an administrator.', 'error');
      return false;
    }

    setCurrentUser(match);
    showToast(`Welcome back, ${match.name}!`, 'success');
    return true;
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setCart([]);
    showToast('Logged out successfully', 'info');
  };

  // Cart operations
  const addToCart = (product: Product, quantity: number, color: string) => {
    if (product.stock === 0) {
      showToast('Out of stock!', 'error');
      return;
    }

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const currentQty = updated[existingIdx].quantity;
        const targetQty = currentQty + quantity;
        
        if (targetQty > product.stock) {
          showToast(`Cannot add more. Restrictional limit is stock (${product.stock})`, 'error');
          return prev;
        }
        
        updated[existingIdx].quantity = targetQty;
        showToast(`Updated "${product.name}" quantity to ${targetQty}`, 'success');
        return updated;
      }

      showToast(`Added "${product.name}" (${color}) to Cart`, 'success');
      return [...prev, { product, quantity, selectedColor: color }];
    });
  };

  const removeFromCart = (productId: string, color: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedColor === color)));
    showToast('Item removed from your cart', 'info');
  };

  const updateCartQuantity = (productId: string, color: string, quantity: number) => {
    const item = cart.find((i) => i.product.id === productId && i.selectedColor === color);
    if (!item) return;

    if (quantity > item.product.stock) {
      showToast(`Strict stock limit reached: ${item.product.stock} available.`, 'error');
      return;
    }

    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }

    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.selectedColor === color
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const isCurrentlyIn = prev.includes(productId);
      if (isCurrentlyIn) {
        showToast(`Removed "${product?.name ?? 'Product'}" from Wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved "${product?.name ?? 'Product'}" to Wishlist`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  return (
    <AppContext.Provider
      value={{
        products,
        categories,
        orders,
        users,
        currentUser,
        cart,
        wishlist,
        toasts,
        addProduct,
        editProduct,
        deleteProduct,
        addCategory,
        editCategory,
        deleteCategory,
        placeOrder,
        updateOrderStatus,
        toggleBlockUser,
        addUser,
        loginUser,
        logoutUser,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
};
