import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, CreditCard, Wallet, Leaf, CheckCircle2, ArrowRight } from 'lucide-react';
import { Pack } from '../types';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Pack[];
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ isOpen, onClose, items, onRemove, onCheckout }: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [savedCountOnCheckout, setSavedCountOnCheckout] = useState(0);

  const total = items.reduce((sum, item) => sum + item.discountPrice, 0);
  const totalSaved = items.reduce((sum, item) => sum + (item.originalPrice - item.discountPrice), 0);

  const handleCheckout = () => {
    if (step === 'cart') {
      setStep('checkout');
    } else if (step === 'checkout') {
      setSavedCountOnCheckout(items.length);
      setStep('success');
      onCheckout();
      setTimeout(() => {
        setStep('cart');
        onClose();
      }, 4000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200]">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-background shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-primary" />
                <h2 className="text-xl font-black tracking-tight">
                  {step === 'cart' ? 'Sepetim' : step === 'checkout' ? 'Ödeme' : 'Tamamlandı!'}
                </h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <AnimatePresence mode="wait">
                {step === 'cart' && (
                  <motion.div
                    key="cart-step"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    {items.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-50">
                        <ShoppingBag size={64} className="text-outline" />
                        <div>
                          <p className="font-black text-lg">Sepetin boş</p>
                          <p className="text-sm font-medium">Kurtarılmayı bekleyen lezzetleri keşfet!</p>
                        </div>
                        <button 
                          onClick={onClose}
                          className="px-6 py-2 bg-primary text-white rounded-full font-bold text-sm"
                        >
                          Alışverişe Başla
                        </button>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.id} className="flex gap-4 p-3 bg-surface rounded-2xl border border-outline-variant/20 group animate-in slide-in-from-right-4">
                          <img src={item.imageUrl} className="w-20 h-20 rounded-xl object-cover shrink-0" alt="" />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{item.storeName}</span>
                            <h3 className="font-bold text-sm text-on-surface truncate">{item.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-lg font-black text-primary">₺{item.discountPrice}</span>
                              <span className="text-[10px] line-through opacity-40 font-bold">₺{item.originalPrice}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="p-2 self-center hover:bg-red-50 hover:text-red-500 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}

                {step === 'checkout' && (
                  <motion.div
                    key="checkout-step"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Summary Card */}
                    <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-primary mb-3">Özet</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                          <span>Paketler ({items.length} adet)</span>
                          <span>₺{total}</span>
                        </div>
                        <div className="flex justify-between text-xs text-secondary font-bold">
                          <span>Toplam Tasarruf</span>
                          <span>-₺{totalSaved}</span>
                        </div>
                        <div className="pt-2 border-t border-primary/20 flex justify-between font-black text-lg">
                          <span>Ödenecek</span>
                          <span className="text-primary">₺{total}</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant px-1">Ödeme Yöntemi Seçin</h4>
                      
                      <button 
                        onClick={() => setPaymentMethod('online')}
                        className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                          paymentMethod === 'online' ? 'border-primary bg-primary/5' : 'border-outline-variant/30 bg-surface'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === 'online' ? 'bg-primary text-white' : 'bg-background'}`}>
                            <CreditCard size={20} />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-bold">Online Ödeme</div>
                            <div className="text-[10px] font-medium opacity-60">Kredi veya Banka Kartı</div>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'online' ? 'border-primary' : 'border-outline-variant'}`}>
                          {paymentMethod === 'online' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                        </div>
                      </button>

                      <button 
                        onClick={() => setPaymentMethod('cod')}
                        className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                          paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-outline-variant/30 bg-surface'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === 'cod' ? 'bg-primary text-white' : 'bg-background'}`}>
                            <Wallet size={20} />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-bold">Kapıda Ödeme</div>
                            <div className="text-[10px] font-medium opacity-60">Nakit veya POS ile teslimatta</div>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-primary' : 'border-outline-variant'}`}>
                          {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                        </div>
                      </button>
                    </div>

                    <div className="bg-secondary/5 p-4 rounded-2xl flex gap-3 items-start border border-secondary/10">
                      <Leaf size={18} className="text-secondary shrink-0 mt-0.5" />
                      <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed">
                        Sadece bu sepetle tam <b>{((savedCountOnCheckout || items.length) * 0.4).toFixed(1)}kg</b> gıda israfını önlediniz. Çevremiz size minnettar!
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div
                    key="success-step"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="relative">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white"
                      >
                        <CheckCircle2 size={48} />
                      </motion.div>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-primary rounded-full -z-10"
                      />
                    </div>
                    
                    <div className="space-y-2">
                        <h3 className="text-2xl font-black text-primary">Süpersiniz! 🌍</h3>
                        <p className="text-base font-bold text-on-surface">Başarıyla {savedCountOnCheckout || items.length} {savedCountOnCheckout === 1 ? 'öğün' : 'öğünü'} kurtardınız.</p>
                        <p className="text-sm font-medium text-on-surface-variant max-w-[240px] mx-auto opacity-70">
                          {paymentMethod === 'cod' 
                            ? 'Siparişiniz alındı. Kapıda ödeme yapmayı unutmayın!' 
                            : 'Rezervasyonunuz onaylandı. Onay kodu SMS ile iletildi.'}
                        </p>
                    </div>

                    <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                       Dünya Artık Daha Yeşil
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && step !== 'success' && (
              <div className="p-6 border-t border-outline-variant/20 bg-surface">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-sm font-bold text-on-surface-variant">Ara Toplam</span>
                   <span className="text-xl font-black">₺{total}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full h-14 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-95"
                >
                  {step === 'cart' ? 'Ödemeye Geç' : 'Ödemeyi Onayla'}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
