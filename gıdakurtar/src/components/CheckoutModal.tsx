import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ShieldCheck, ShoppingBag, Loader2 } from 'lucide-react';
import { Pack } from '../types';

interface CheckoutModalProps {
  pack: Pack | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function CheckoutModal({ pack, onClose, onConfirm }: CheckoutModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!pack) return null;

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ pack }),
      });

      const data = await response.json();

      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else if (data.simulated) {
        // Mock success for demo
        setTimeout(() => {
          setIsProcessing(false);
          onConfirm();
        }, 1500);
      } else {
        throw new Error(data.error || 'Ödeme başlatılamadı');
      }
    } catch (error) {
      console.error('Payment Error:', error);
      alert('Ödeme sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-surface rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center">
            <h3 className="text-xl font-extrabold tracking-tight">Rezervasyon Yap</h3>
            <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Item Info */}
            <div className="flex gap-4 p-4 bg-background rounded-2xl">
              <img src={pack.imageUrl} className="w-20 h-20 rounded-xl object-cover" alt="" />
              <div className="flex flex-col justify-center">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{pack.storeName}</span>
                <h4 className="text-base font-bold text-on-surface leading-tight">{pack.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-on-surface-variant line-through font-medium opacity-60">₺{pack.originalPrice}</span>
                  <span className="text-lg font-black text-primary">₺{pack.discountPrice}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Ödeme Yöntemi</label>
              <div className="p-4 bg-background border-2 border-primary/20 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <CreditCard size={20} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Mastercard •••• 4242</div>
                    <div className="text-[10px] font-medium text-on-surface-variant">Varsayılan Kart</div>
                  </div>
                </div>
                <button className="text-xs font-bold text-primary">Değiştir</button>
              </div>
            </div>

            {/* Note */}
            <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <ShieldCheck size={18} className="text-primary mt-0.5 shrink-0" />
              <p className="text-[11px] font-medium text-on-surface-variant leading-relaxed">
                Bu rezervasyon ile <b>~0.5kg karbon salınımını</b> önleyeceksiniz. Paketinizi mağazadan <b>{pack.pickupTime}</b> saatleri arasında almayı unutmayın.
              </p>
            </div>

            {/* Action */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              disabled={isProcessing}
              onClick={handleCheckout}
              className="w-full h-16 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 text-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <Loader2 size={22} className="animate-spin" />
              ) : (
                <ShoppingBag size={22} />
              )}
              {isProcessing ? 'İşleniyor...' : 'Ödemeyi Tamamla ve Rezerve Et'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
