import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Menu, UserCircle, SwitchCamera, ShoppingCart, ShoppingBag, X, Trash2 } from 'lucide-react';
import UserHome from './components/UserHome';
import UserProfile from './components/UserProfile';
import BusinessDashboard from './components/BusinessDashboard';
import BottomNav from './components/BottomNav';
import CartDrawer from './components/CartDrawer';
import SproutCelebration from './components/SproutCelebration';

import LoginScreen from './components/LoginScreen';
import { CATEGORIES, MOCK_PACKS as INITIAL_PACKS } from './constants';
import { Pack, Order } from './types';

type AppMode = 'customer' | 'business';

export default function App() {
  const [packs, setPacks] = useState<Pack[]>(INITIAL_PACKS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mode, setMode] = useState<AppMode>('customer');
  const [activeTab, setActiveTab] = useState('home');
  const [businessTab, setBusinessTab] = useState('dashboard');
  const [savedCount, setSavedCount] = useState(3);
  const [cart, setCart] = useState<Pack[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{ isOpen: boolean; count: number }>({ isOpen: false, count: 0 });
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'o-1',
      title: 'Taze Poğaça ve Simit Sepeti',
      store: 'Simav Lezzet Sarayı',
      price: '₺6.00',
      saving: '14.00₺ Tasarruf',
      date: 'Dün',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'o-2',
      title: 'Karışık Meyve Sepeti (Olgun)',
      store: 'Simav Lezzet Sarayı',
      price: '₺18.00',
      saving: '32.00₺ Tasarruf',
      date: '3 gün önce',
      image: 'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?q=80&w=200&auto=format&fit=crop'
    }
  ]);

  const handleAddPack = (newPack: Pack) => {
    setPacks(prev => [newPack, ...prev]);
  };

  const handleUpdatePack = (updatedPack: Pack) => {
    setPacks(prev => prev.map(p => p.id === updatedPack.id ? updatedPack : p));
  };

  const handleDeletePack = (id: string) => {
    setPacks(prev => prev.filter(p => p.id !== id));
  };

  const handleLogin = (selectedMode: AppMode) => {
    setMode(selectedMode);
    setIsLoggedIn(true);
  };

  const addToCart = (pack: Pack) => {
    setCart(prev => [...prev, pack]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const greeningLevel = Math.min(savedCount / 10, 1);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div 
      className="min-h-screen bg-background font-sans selection:bg-primary/10 select-none transition-all duration-1000"
      style={{
        ['--color-primary' as any]: `hsl(${135}, ${40 + (greeningLevel * 50)}%, ${35 - (greeningLevel * 5)}%)`,
        ['--color-primary-container' as any]: `hsl(${135}, ${40 + (greeningLevel * 30)}%, ${greeningLevel > 0.5 ? 92 : 97}%)`,
        ['--color-background' as any]: `hsl(${135}, ${5 + (greeningLevel * 20)}%, ${98 - (greeningLevel * 3)}%)`,
        ['--color-on-primary' as any]: greeningLevel > 0.8 ? '#ffffff' : '#ffffff',
      }}
    >
      {/* Universal Desktop Header (Hidden on Business Mobile view as it has its own) */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 z-50 px-6 flex justify-between items-center transition-all">
        <div className="flex items-center gap-3">
          <button className="md:hidden p-2 hover:bg-surface-variant/50 rounded-full transition-colors">
            <Menu size={20} className="text-on-surface-variant" />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-xl">
              <Leaf size={18} className="text-white fill-white/20" />
            </div>
            <h1 className="font-display text-xl font-extrabold tracking-tight text-primary">GıdaKurtar</h1>
          </div>
        </div>

        {mode === 'customer' && (
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => { setMode('customer'); setActiveTab('home'); }}
              className={`text-sm font-bold transition-all ${mode === 'customer' && activeTab === 'home' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Ana Sayfa
            </button>
            <button 
              onClick={() => { setMode('customer'); setActiveTab('profile'); }}
              className={`text-sm font-bold transition-all ${mode === 'customer' && activeTab === 'profile' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Profil, Siparişler & Adresler
            </button>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {/* Cart Icon */}
          {mode === 'customer' && (
            <button 
              onClick={() => setShowCart(true)}
              className="relative p-2.5 bg-primary/10 hover:bg-primary/20 rounded-xl transition-all group"
            >
              <ShoppingCart size={20} className="text-primary group-hover:scale-110 transition-transform" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm shadow-primary/20">
                  {cart.length}
                </span>
              )}
            </button>
          )}

          {/* Role Status and Toggle */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-surface-variant/30 rounded-full border border-outline-variant/10">
            <span className={`w-2 h-2 rounded-full ${mode === 'customer' ? 'bg-primary' : 'bg-secondary'} animate-pulse`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              {mode === 'customer' ? 'Müşteri Paneli' : 'İşletme Paneli'}
            </span>
          </div>

          <button 
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 px-3 py-1.5 text-on-surface-variant hover:text-red-500 rounded-full transition-all group"
          >
            <SwitchCamera size={14} className="group-hover:rotate-180 transition-transform duration-500" />
            <span className="hidden sm:inline text-[10px] font-black uppercase tracking-widest">
              Çıkış / Değiştir
            </span>
          </button>

          <button 
            onClick={() => {
              if (mode === 'customer') {
                setActiveTab('profile');
              } else {
                setBusinessTab('settings');
              }
            }}
            className={`w-9 h-9 rounded-full overflow-hidden border-2 hover:scale-105 transition-transform ${mode === 'customer' ? 'border-primary/20' : 'border-secondary/20'}`}
          >
             <img 
               src={mode === 'customer' 
                 ? "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=100&auto=format&fit=crop"
                 : "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=100&auto=format&fit=crop"
               } 
               className="w-full h-full object-cover" 
               alt="Profile" 
             />
          </button>
        </div>
      </header>

      {/* Hero Margin */}
      <div className="h-16" />

      <main className="relative flex flex-col min-h-[calc(100vh-64px)] overflow-x-hidden">
        <AnimatePresence mode="wait">
          {mode === 'customer' ? (
            <motion.div
              key="customer"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              {activeTab === 'profile' 
                ? <UserProfile savedCount={savedCount} orders={orders} /> 
                : <UserHome 
                    packs={packs} 
                    onSavedIncrease={(p?: Pack) => {
                      setSavedCount(prev => prev + 1);
                      if (p) {
                        const checkoutTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
                        const newOrder: Order = {
                          id: 'o-' + Math.random().toString(36).substr(2, 9),
                          title: p.title,
                          store: p.storeName,
                          price: `₺${p.discountPrice.toFixed(2)}`,
                          saving: `${(p.originalPrice - p.discountPrice).toFixed(2)}₺ Tasarruf`,
                          date: `Bugün ${checkoutTime}`,
                          image: p.imageUrl
                        };
                        setOrders(prev => [newOrder, ...prev]);
                      }
                      setCelebrationData({ isOpen: true, count: 1 });
                    }} 
                    onAddToCart={addToCart} 
                    onNavigateToProfile={() => setActiveTab('profile')}
                  />
              }
              <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
            </motion.div>
          ) : (
            <motion.div
              key="business"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <BusinessDashboard 
                packs={packs} 
                onAddPack={handleAddPack} 
                onUpdatePack={handleUpdatePack}
                onDeletePack={handleDeletePack}
                activeTab={businessTab} 
                setActiveTab={setBusinessTab} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Components */}
        <CartDrawer 
          isOpen={showCart} 
          onClose={() => setShowCart(false)} 
          items={cart} 
          onRemove={removeFromCart} 
          onCheckout={() => {
            const countToCelebrate = cart.length;
            const checkoutTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
            const newOrders: Order[] = cart.map(item => ({
              id: 'o-' + Math.random().toString(36).substr(2, 9),
              title: item.title,
              store: item.storeName,
              price: `₺${item.discountPrice.toFixed(2)}`,
              saving: `${(item.originalPrice - item.discountPrice).toFixed(2)}₺ Tasarruf`,
              date: `Bugün ${checkoutTime}`,
              image: item.imageUrl
            }));
            setOrders(prev => [...newOrders, ...prev]);
            setSavedCount(prev => prev + countToCelebrate);
            setCelebrationData({ isOpen: true, count: countToCelebrate });
            clearCart();
          }}
        />

        <SproutCelebration 
          isOpen={celebrationData.isOpen} 
          count={celebrationData.count} 
          onClose={() => setCelebrationData(prev => ({ ...prev, isOpen: false }))} 
        />
      </main>

      {/* Decorative Blur and noise or grain could be added here if needed */}
    </div>
  );
}
