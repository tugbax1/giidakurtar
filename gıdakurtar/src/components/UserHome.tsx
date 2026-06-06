import { useState } from 'react';
import { Search, SlidersHorizontal, Map as MapIcon, ChevronRight, Utensils, Croissant, ShoppingBasket, Coffee, Soup, Bell, Leaf, IceCream, Apple, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, MOCK_PACKS } from '../constants';
import PackCard from './PackCard';
import CheckoutModal from './CheckoutModal';
import { Pack } from '../types';

const ICON_MAP: Record<string, any> = {
  Utensils,
  Croissant,
  ShoppingBasket,
  Coffee,
  Soup,
  IceCream,
  Apple
};

export default function UserHome({ 
  packs, 
  onSavedIncrease, 
  onAddToCart, 
  onNavigateToProfile 
}: { 
  packs: Pack[], 
  onSavedIncrease: (pack?: Pack) => void, 
  onAddToCart: (p: Pack) => void,
  onNavigateToProfile?: () => void 
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const handleConfirmPurchase = () => {
    if (selectedPack) {
      onSavedIncrease(selectedPack);
    } else {
      onSavedIncrease();
    }
    setSelectedPack(null);
    // Show success notification simulation
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 5000);
  };

  const filteredPacks = packs.filter(pack => selectedCategory === 'all' || pack.category === selectedCategory);

  return (
    <div className="w-full max-w-7xl mx-auto px-5 pb-24 pt-6">
      {/* In-app Notification Simulation */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ y: -100, opacity: 0, scale: 0.8 }}
            animate={{ y: 20, opacity: 1, scale: 1 }}
            exit={{ y: -100, opacity: 0, scale: 0.8 }}
            className="fixed top-0 left-1/2 -track-x-1/2 z-[200] w-[90%] max-w-md bg-primary text-white p-5 rounded-3xl shadow-2xl shadow-primary/40 flex gap-4 items-center border border-white/20"
            style={{ left: '50%', transform: 'translateX(-50%)' }}
          >
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
              <Leaf size={32} className="fill-white animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-black uppercase tracking-tight">Harika İş! 🌍</h4>
              <p className="text-sm font-bold opacity-90 leading-tight">Bir öğünü daha israftan kurtardın. Uygulama artık daha yeşil!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CheckoutModal 
        pack={selectedPack} 
        onClose={() => setSelectedPack(null)} 
        onConfirm={handleConfirmPurchase}
      />

      {/* Welcome & Profile Shortcut Quick Link */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm"
      >
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0 text-primary">
            <User size={24} />
          </div>
          <div>
            <h3 className="font-extrabold text-on-surface text-base">Müşteri Profiliniz Hazır! 👤</h3>
            <p className="text-xs text-on-surface-variant font-bold leading-relaxed opacity-90 mt-0.5">
              Sipariş Geçmişiniz, Kayıtlı Kredi Kartlarınız ve Kayıtlı Teslimat Adresleriniz artık tek bir yerde!
            </p>
          </div>
        </div>
        <button 
          onClick={onNavigateToProfile}
          className="w-full md:w-auto px-6 h-12 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/10 hover:bg-primary/95 transition-all hover:scale-[1.03] active:scale-[0.97]"
        >
          Profili ve Kayıtlı Bilgileri Gör ➔
        </button>
      </motion.div>

      {/* Search Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-md pt-2 pb-4 z-40">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <input
            type="text"
            placeholder="Yemek veya mağaza ara..."
            className="w-full h-14 pl-12 pr-12 bg-surface-variant/40 rounded-2xl border-none focus:ring-2 focus:ring-primary font-medium text-sm transition-all shadow-sm"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary p-1 rounded-full hover:bg-primary/10 transition-colors">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-3 py-4 no-scrollbar">
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat.id;
            const Icon = ICON_MAP[cat.icon];
            
            return (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full font-bold text-[13px] transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-surface-variant/50 text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                {Icon && <Icon size={18} className={isSelected ? 'text-white' : 'text-primary'} />}
                {cat.name}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <section className="mt-4">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">Yakındaki Sürprizler</h2>
          <button className="text-primary text-sm font-bold flex items-center hover:underline">
            Haritayı Görüntüle <ChevronRight size={16} />
          </button>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPacks
              .map((pack) => (
                <motion.div
                  key={pack.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3 }}
                >
                  <PackCard 
                    pack={pack} 
                    onPurchase={(p) => setSelectedPack(p)} 
                    onAddToCart={(p) => onAddToCart(p)}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredPacks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <Soup size={48} className="mb-4" />
            <p className="font-bold">Bu kategoride şu an aktif paket bulunmuyor.</p>
          </div>
        )}
      </section>

      {/* Map FAB (Mobile) */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="md:hidden fixed bottom-28 right-5 bg-primary text-white h-14 px-7 rounded-full shadow-xl shadow-primary/30 flex items-center gap-2 font-bold z-40"
      >
        <MapIcon size={20} />
        Harita
      </motion.button>
    </div>
  );
}
