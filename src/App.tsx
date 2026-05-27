/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { FloatingToast } from './components/FloatingToast';

// Consumer Storefront Pages
import { Home } from './pages/user/Home';
import { ProductListing } from './pages/user/ProductListing';
import { ProductDetails } from './pages/user/ProductDetails';
import { Cart } from './pages/user/Cart';
import { Checkout } from './pages/user/Checkout';
import { LoginRegister } from './pages/user/LoginRegister';
import { UserDashboard } from './pages/user/UserDashboard';

// Administrator Operations Console Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProductManagement } from './pages/admin/ProductManagement';
import { CategoryManagement } from './pages/admin/CategoryManagement';
import { OrderManagement } from './pages/admin/OrderManagement';
import { UserManagement } from './pages/admin/UserManagement';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Customer Store Frontlines */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/profile" element={<UserDashboard />} />

          {/* Admin Operations Panel Console */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<ProductManagement />} />
          <Route path="/admin/categories" element={<CategoryManagement />} />
          <Route path="/admin/orders" element={<OrderManagement />} />
          <Route path="/admin/users" element={<UserManagement />} />

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        {/* Dynamic global reactive notification systems */}
        <FloatingToast />
      </BrowserRouter>
    </AppProvider>
  );
}
