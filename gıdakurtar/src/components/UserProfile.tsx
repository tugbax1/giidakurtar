import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Wallet, 
  Leaf, 
  ShieldCheck, 
  MapPin, 
  Lock, 
  Recycle,
  User,
  ChevronRight,
  CreditCard,
  PlusCircle,
  X
} from 'lucide-react';
import { MOCK_ACHIEVEMENTS } from '../constants';
import { Order, Address } from '../types';

interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  type: string;
  isDefault: boolean;
}

export default function UserProfile({ savedCount, orders }: { savedCount: number; orders: Order[] }) {
  const [avatarUrl, setAvatarUrl] = useState("https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=400&auto=format&fit=crop");
  const [showAddCard, setShowAddCard] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', brand: 'Mastercard', last4: '4242', type: 'Kredi Kartı', isDefault: true }
  ]);
  const [newCard, setNewCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Address State Management
  const [addresses, setAddresses] = useState<Address[]>([
    { id: 'addr-1', title: 'Evim 🏠', fullAddress: 'Yeni Mahalle, Cumhuriyet Caddesi No:45 Kat:3', city: 'Simav, Kütahya', isDefault: true },
    { id: 'addr-2', title: 'İş Yerim 🏢', fullAddress: 'Fatih Mahallesi, Atatürk Bulvarı No:12 Kat:2', city: 'Simav, Kütahya', isDefault: false }
  ]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ title: '', fullAddress: '', city: 'Simav, Kütahya' });

  // Progress logic
  const mealsTarget = 10;
  const progressPercent = Math.min((savedCount / mealsTarget) * 100, 100);
  const strokeDashoffset = 283 - (283 * progressPercent) / 100;

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  };

  const handleAddCard = (e: FormEvent) => {
    e.preventDefault();
    if (newCard.number.length < 16) return;
    
    const newMethod: PaymentMethod = {
      id: Math.random().toString(36).substr(2, 9),
      brand: newCard.number.startsWith('4') ? 'Visa' : 'Mastercard',
      last4: newCard.number.slice(-4),
      type: 'Kredi Kartı',
      isDefault: paymentMethods.length === 0
    };

    setPaymentMethods([...paymentMethods, newMethod]);
    setNewCard({ number: '', expiry: '', cvc: '', name: '' });
    setShowAddCard(false);
  };

  const handleRemoveCard = (id: string) => {
    setPaymentMethods(prev => prev.filter(item => item.id !== id));
  };

  const handleSetDefaultCard = (id: string) => {
    setPaymentMethods(prev => prev.map(item => ({
      ...item,
      isDefault: item.id === id
    })));
  };

  // Address Handlers
  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    if (!newAddress.title || !newAddress.fullAddress) return;
    
    const address: Address = {
      id: "addr-" + Math.random().toString(36).substr(2, 9),
      title: newAddress.title,
      fullAddress: newAddress.fullAddress,
      city: newAddress.city || 'Simav, Kütahya',
      isDefault: addresses.length === 0
    };
    
    setAddresses([...addresses, address]);
    setNewAddress({ title: '', fullAddress: '', city: 'Simav, Kütahya' });
    setShowAddAddress(false);
  };

  const handleRemoveAddress = (id: string) => {
    setAddresses(prev => prev.filter(item => item.id !== id));
  };

  const handleSetDefaultAddress = (id: string) => {
    setAddresses(prev => prev.map(item => ({
      ...item,
      isDefault: item.id === id
    })));
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-5 pt-8 pb-24 space-y-10">
      {/* Hero Impact */}
      <section className="flex flex-col items-center text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 bg-primary-container/30 text-primary px-4 py-1.5 rounded-full mb-6 border border-primary/20"
        >
          <Leaf size={14} className="fill-primary" />
          <span className="text-xs font-bold uppercase tracking-wider">
             {savedCount >= 10 ? 'Etki Seviyesi: Doğa Dostu' : savedCount >= 5 ? 'Etki Seviyesi: Fidan' : 'Etki Seviyesi: Filiz'}
          </span>
        </motion.div>

        {/* Progress Spinner */}
        <div className="relative w-48 h-48 flex items-center justify-center mb-6">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle 
              cx="50" cy="50" r="45" 
              fill="none" stroke="currentColor" strokeWidth="6" 
              className="text-surface-variant/40"
            />
            <motion.circle 
              cx="50" cy="50" r="45" 
              fill="none" stroke="currentColor" strokeWidth="8" 
              strokeDasharray="283"
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
              className="text-primary drop-shadow-[0_4px_12px_rgba(0,110,28,0.3)]"
            />
          </svg>
          <button 
            onClick={handleAvatarClick}
            className="w-36 h-36 rounded-full overflow-hidden p-1 bg-surface z-10 hover:scale-105 transition-transform group relative cursor-pointer"
          >
            <img 
              src={avatarUrl} 
              className="w-full h-full rounded-full object-cover"
              alt="Avatar"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <PlusCircle className="text-white" size={32} />
            </div>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-on-surface max-w-sm leading-tight">
          {savedCount > 0 
            ? `Tebrikler! ${savedCount} öğünü başarıyla kurtardınız.` 
            : 'Henüz bir öğün kurtarmadınız. Hemen başlayın!'}
        </h1>
        <p className="text-on-surface-variant text-sm font-medium mt-3 max-w-xs leading-relaxed opacity-80">
          Gerçekten bir fark yaratıyorsunuz. Yeşil çalışmalarınıza devam edin!
        </p>
      </section>

      {/* Stats Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <CompactStat icon={ShoppingBag} value={String(savedCount + 39)} label="Kurtarılan Toplam Öğün" color="text-primary" />
        <CompactStat icon={Wallet} value={`₺${(savedCount * 15 + 185).toFixed(0)}`} label="Tasarruf Edilen Para" color="text-secondary" />
        <div className="col-span-2 md:col-span-1 bg-primary-container text-white p-5 rounded-2xl relative overflow-hidden shadow-lg shadow-primary/20">
          <Recycle className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          <Leaf size={24} className="mb-4 fill-white/20" />
          <div className="text-2xl font-black">{((savedCount * 0.4) + 15).toFixed(1)} kg</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">CO2 Azaltımı</div>
        </div>
      </section>

      {/* Achievements */}
      <section>
        <h3 className="text-lg font-extrabold text-on-surface mb-5 px-1 tracking-tight">Kazanılan Rozetler</h3>
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-5 px-5">
          {MOCK_ACHIEVEMENTS.map((badge) => {
            // Unlock fidan and doğa dostu based on count
            const isLocked = badge.id === '3' && savedCount < 10;
            return (
              <div key={badge.id} className="flex-shrink-0 flex flex-col items-center gap-3 w-28">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center relative shadow-md transition-all ${
                  isLocked 
                    ? 'bg-surface-variant/40 border border-outline-variant/30 opacity-60' 
                    : 'bg-white border-2 border-primary/20 ring-4 ring-primary/5'
                }`}>
                  {badge.iconName === 'ShieldCheck' && <ShieldCheck className="text-secondary fill-secondary/10" size={32} />}
                  {badge.iconName === 'MapPin' && <MapPin className="text-primary fill-primary/10" size={32} />}
                  {badge.iconName === 'Lock' && <Lock className="text-outline" size={28} />}
                  
                  {badge.level && (
                    <div className="absolute -bottom-2 bg-secondary text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase">
                      Level {badge.level}
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-black text-center leading-tight uppercase tracking-widest">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Past Orders / Sipariş Geçmişi */}
      <section>
        <div className="flex justify-between items-center mb-5 px-1">
          <h3 className="text-lg font-extrabold text-on-surface tracking-tight">Sipariş / Alışveriş Geçmişi</h3>
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-surface-variant/30 text-on-surface-variant rounded-full">
            {orders.length} Sipariş
          </span>
        </div>
        <div className="space-y-3">
          {orders.map((order) => (
            <HistoryItem 
              key={order.id}
              title={order.title} 
              store={order.store} 
              price={order.price} 
              saving={order.saving}
              date={order.date}
              image={order.image}
            />
          ))}
        </div>
      </section>

      {/* Saved Addresses / Kayıtlı Adreslerim */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-lg font-extrabold text-on-surface tracking-tight">Kayıtlı Adreslerim</h3>
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-primary/10 text-primary rounded-full">
            {addresses.length} Adres
          </span>
        </div>
        
        <div className="space-y-3">
          <AnimatePresence>
            {addresses.map((addr) => (
              <motion.div
                key={addr.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <AddressItem 
                  id={addr.id}
                  title={addr.title}
                  fullAddress={addr.fullAddress}
                  city={addr.city}
                  isDefault={addr.isDefault}
                  onSetDefault={() => handleSetDefaultAddress(addr.id)}
                  onRemove={() => handleRemoveAddress(addr.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {showAddAddress ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-surface p-6 rounded-2xl border border-primary/20 shadow-lg space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    Yeni Adres Tanımla
                  </h4>
                  <button onClick={() => setShowAddAddress(false)} className="text-outline hover:text-on-surface transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddAddress} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Adres Başlığı (örn. Ev, İş vb.)</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Evim 🏠, İş Yerim 🏢"
                      className="w-full h-12 px-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all"
                      value={newAddress.title}
                      onChange={(e) => setNewAddress({...newAddress, title: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Açık Adres</label>
                    <textarea 
                      required
                      rows={2}
                      placeholder="Mahalle, sokak, apartman adı, daire numarası ve detaylı detaylar..."
                      className="w-full p-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all resize-none"
                      value={newAddress.fullAddress}
                      onChange={(e) => setNewAddress({...newAddress, fullAddress: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">İl / İlçe</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Simav, Kütahya"
                      className="w-full h-12 px-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    Adresi Kaydet
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowAddAddress(true)}
                className="w-full p-4 rounded-2xl border-2 border-dashed border-outline-variant/30 flex items-center justify-center gap-2 text-on-surface-variant hover:border-primary/40 hover:text-primary transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <PlusCircle size={18} />
                </div>
                <span className="text-sm font-bold">Yeni Adres Ekle</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Payment Methods / Ödeme Yöntemleri */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-lg font-extrabold text-on-surface tracking-tight">Kayıtlı Kartlarım</h3>
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-secondary/10 text-secondary rounded-full">
            {paymentMethods.length} Kart
          </span>
        </div>
        <div className="space-y-3">
          <AnimatePresence>
            {paymentMethods.map((method) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <PaymentItem 
                  brand={method.brand} 
                  last4={method.last4} 
                  type={method.type}
                  isDefault={method.isDefault}
                  onSetDefault={() => handleSetDefaultCard(method.id)}
                  onRemove={() => handleRemoveCard(method.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {showAddCard ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-surface p-6 rounded-2xl border border-primary/20 shadow-lg space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <PlusCircle size={16} className="text-primary" />
                    Yeni Kart Tanımla
                  </h4>
                  <button onClick={() => setShowAddCard(false)} className="text-outline hover:text-on-surface transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddCard} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Kart Numarası</label>
                    <input 
                      required
                      type="text" 
                      maxLength={16}
                      placeholder="0000 0000 0000 0000"
                      className="w-full h-12 px-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all"
                      value={newCard.number}
                      onChange={(e) => setNewCard({...newCard, number: e.target.value.replace(/\D/g,'')})}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">SKT</label>
                      <input 
                        required
                        type="text" 
                        maxLength={5}
                        placeholder="AA/YY"
                        className="w-full h-12 px-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all"
                        value={newCard.expiry}
                        onChange={(e) => setNewCard({...newCard, expiry: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">CVC</label>
                      <input 
                        required
                        type="password" 
                        maxLength={3}
                        placeholder="***"
                        className="w-full h-12 px-4 bg-background border border-outline-variant/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium transition-all"
                        value={newCard.cvc}
                        onChange={(e) => setNewCard({...newCard, cvc: e.target.value.replace(/\D/g,'')})}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-12 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wide shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    Kartı Kaydet
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowAddCard(true)}
                className="w-full p-4 rounded-2xl border-2 border-dashed border-outline-variant/30 flex items-center justify-center gap-2 text-on-surface-variant hover:border-primary/40 hover:text-primary transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <PlusCircle size={18} />
                </div>
                <span className="text-sm font-bold">Yeni Kart Ekle</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

function PaymentItem({ brand, last4, type, isDefault, onSetDefault, onRemove }: any) {
  return (
    <div className="bg-surface p-4 rounded-2xl flex items-center justify-between shadow-sm border border-outline-variant/10 hover:border-primary/10 transition-all">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center">
          <CreditCard size={24} className="text-secondary" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-on-surface">{brand} •••• {last4}</h4>
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none mt-1">{type}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {isDefault ? (
          <span className="bg-primary/10 text-primary text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tighter">Varsayılan</span>
        ) : (
          <button 
            type="button" 
            onClick={onSetDefault}
            className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary px-2.5 py-1 bg-background rounded-lg transition-all"
          >
            Varsayılan Yap
          </button>
        )}
        {!isDefault && (
          <button 
            type="button" 
            onClick={onRemove}
            className="p-1 px-2.5 text-xs text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg font-semibold transition-all"
          >
            Sil
          </button>
        )}
      </div>
    </div>
  );
}

function AddressItem({ id, title, fullAddress, city, isDefault, onSetDefault, onRemove }: any) {
  return (
    <div className="bg-surface p-4 rounded-2xl flex items-center justify-between shadow-sm border border-outline-variant/10 hover:border-primary/10 transition-all">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center shrink-0">
          <MapPin size={24} className="text-primary" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-black text-on-surface truncate">{title}</h4>
            {isDefault && (
              <span className="bg-primary/10 text-primary text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide">Varsayılan</span>
            )}
          </div>
          <p className="text-xs font-semibold text-on-surface-variant leading-tight mt-1 truncate max-w-xs">{fullAddress}</p>
          <p className="text-[10px] font-black text-outline uppercase tracking-widest mt-0.5">{city}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {!isDefault && (
          <button 
            type="button"
            onClick={onSetDefault}
            className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary px-2.5 py-1 bg-background rounded-lg transition-all"
          >
            Öncelikli Yap
          </button>
        )}
        <button 
          type="button"
          onClick={onRemove}
          className="p-1 px-2.5 text-xs text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg font-semibold transition-all"
        >
          Sil
        </button>
      </div>
    </div>
  );
}

function CompactStat({ icon: Icon, value, label, color }: { icon: any, value: string, label: string, color: string }) {
  return (
    <div className="bg-surface rounded-2xl p-5 border border-outline-variant/10 shadow-sm relative group overflow-hidden">
      <div className="absolute -right-2 -top-2 w-12 h-12 bg-background/50 rounded-full blur-xl group-hover:scale-150 transition-transform" />
      <Icon size={24} className={`${color} mb-4`} />
      <div className="text-2xl font-black text-on-surface">{value}</div>
      <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-tight mt-1">{label}</div>
    </div>
  );
}

function HistoryItem({ title, store, price, saving, date, image }: any) {
  return (
    <div className="bg-surface p-3 rounded-2xl flex items-center gap-4 shadow-sm border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer">
      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
        <img src={image} className="w-full h-full object-cover" alt={title} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-on-surface truncate tracking-tight">{title}</h4>
        <p className="text-xs font-medium text-on-surface-variant truncate opacity-80">{store}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-lg">{saving}</span>
          <span className="text-[10px] font-medium text-on-surface-variant">{date}</span>
        </div>
      </div>
      <div className="text-right">
        <span className="text-sm font-bold text-on-surface">{price}</span>
      </div>
    </div>
  );
}
