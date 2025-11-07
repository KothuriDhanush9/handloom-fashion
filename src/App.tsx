import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ArtisanDashboard } from './components/ArtisanDashboard';
import { BuyerDashboard } from './components/BuyerDashboard';
import { MarketingDashboard } from './components/MarketingDashboard';
import { Toaster } from './components/ui/sonner';
import { mockProducts } from './lib/mockData';

export type UserRole = 'admin' | 'artisan' | 'buyer' | 'marketing';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  artisanId: string;
  artisanName: string;
  image: string;
  stock: number;
  region: string;
  material: string;
  featured: boolean;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  artisanId: string;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'completed';
  budget: number;
  spent: number;
  reach: number;
  conversions: number;
  startDate: string;
  endDate: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <>
      {currentUser.role === 'admin' && (
        <AdminDashboard user={currentUser} onLogout={handleLogout} products={products} setProducts={setProducts} />
      )}
      {currentUser.role === 'artisan' && (
        <ArtisanDashboard user={currentUser} onLogout={handleLogout} products={products} setProducts={setProducts} />
      )}
      {currentUser.role === 'buyer' && (
        <BuyerDashboard user={currentUser} onLogout={handleLogout} products={products} setProducts={setProducts} />
      )}
      {currentUser.role === 'marketing' && (
        <MarketingDashboard user={currentUser} onLogout={handleLogout} />
      )}
      <Toaster />
    </>
  );
}

export default App;