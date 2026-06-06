import { motion } from 'motion/react';
import { Heart, MapPin, Store, ShoppingCart, ShoppingBag } from 'lucide-react';
import { Pack } from '../types';

interface PackCardProps {
  pack: Pack;
  onAddToCart?: (pack: Pack) => void;
  onPurchase?: (pack: Pack) => void;
}

export default function PackCard({ pack, onAddToCart, onPurchase }: PackCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/30 flex flex-col group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={pack.imageUrl}
          alt={pack.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-red-600 text-white font-bold text-sm px-3 py-1 rounded-full shadow-lg">
          -{pack.discountPercentage}%
        </div>
        
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          {pack.distance && (
            <div className="bg-surface/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm text-xs font-bold">
              <MapPin size={12} className="text-primary" />
              {pack.distance}
            </div>
          )}
        </div>

        <button className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-md text-slate-400 hover:text-red-500 transition-colors">
          <Heart size={18} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 text-on-surface-variant text-xs font-bold mb-1 opacity-80 uppercase">
          <Store size={14} />
          {pack.storeName}
        </div>
        <h3 className="text-lg font-extrabold text-on-surface leading-tight mb-3 line-clamp-1">
          {pack.title}
        </h3>
        
        <div className="mt-auto">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-outline-variant/30">
            <div className="flex items-center gap-2">
              <span className="text-sm text-on-surface-variant line-through font-medium opacity-60">
                ₺{pack.originalPrice.toFixed(2)}
              </span>
              <span className="text-xl font-extrabold text-primary">
                ₺{pack.discountPrice.toFixed(2)}
              </span>
            </div>
            
            <span className={`px-2 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider ${
              pack.stockCount <= 2 
                ? 'bg-red-50 text-red-600' 
                : 'bg-primary/10 text-primary'
            }`}>
              {pack.stockCount === 1 ? 'Son 1 Adet!' : `${pack.stockCount} Adet Kaldı`}
            </span>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => onAddToCart?.(pack)}
              className="flex-1 h-11 bg-primary/10 text-primary rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <ShoppingCart size={16} />
              Sepete Ekle
            </button>
            <button 
              onClick={() => onPurchase?.(pack)}
              className="h-11 px-4 bg-primary text-white rounded-xl text-xs font-black hover:bg-primary/90 transition-all active:scale-95 flex items-center justify-center"
            >
              Hemen Al
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
