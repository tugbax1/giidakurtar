import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Wallet, 
  Leaf, 
  Recycle, 
  Globe, 
  Clock, 
  Package, 
  Tag, 
  PlusCircle, 
  Store,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  MapPin,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  ArrowUpRight,
  CreditCard,
  History,
  Sparkles,
  Rocket,
  Bell,
  Users,
  CheckCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import StatCard from './StatCard';
import { Pack } from '../types';

const SALES_DATA = [
  { day: 'Pzt', sales: 120 },
  { day: 'Sal', sales: 150 },
  { day: 'Çar', sales: 180 },
  { day: 'Per', sales: 140 },
  { day: 'Cum', sales: 210 },
  { day: 'Cmt', sales: 250 },
  { day: 'Paz', sales: 190 },
];

const INVENTORY_DATA = [
  { name: 'Fırın', value: 12, color: '#006e1c' },
  { name: 'Tatlı', value: 8, color: '#4caf50' },
  { name: 'Meyve&Sebze', value: 15, color: '#ff9800' },
  { name: 'Diğer', value: 5, color: '#7a5649' },
];

export default function BusinessDashboard({ 
  packs, 
  onAddPack,
  onUpdatePack,
  onDeletePack,
  activeTab,
  setActiveTab
}: { 
  packs: Pack[], 
  onAddPack: (p: Pack) => void,
  onUpdatePack?: (p: Pack) => void,
  onDeletePack?: (id: string) => void,
  activeTab?: string,
  setActiveTab?: (tab: string) => void
}) {
  const [localView, setLocalView] = useState('dashboard');
  const currentView = activeTab || localView;
  const setCurrentView = setActiveTab || setLocalView;
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPack, setEditingPack] = useState<Pack | null>(null);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView packs={packs} onAddPack={onAddPack} setCurrentView={setCurrentView} />;
      case 'store':
        return (
          <StoreView 
            packs={packs} 
            onOpenCreateModal={() => setShowCreateModal(true)} 
            onEditPack={(p) => {
              setEditingPack(p);
              setShowEditModal(true);
            }} 
            setCurrentView={setCurrentView} 
          />
        );
      case 'visibility':
        return <VisibilityView packs={packs} />;
      case 'analytics':
        return <AnalyticsView />;
      case 'earnings':
        return <EarningsView />;
      case 'settings':
        return <StoreProfileView />;
      default:
        return <DashboardView packs={packs} onAddPack={onAddPack} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Create Pack Modal */}
      <CreatePackModal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)} 
        onAddPack={(p) => {
          onAddPack(p);
          setShowCreateModal(false);
        }} 
      />
      {/* Edit Pack Modal */}
      <EditPackModal 
        isOpen={showEditModal} 
        onClose={() => {
          setShowEditModal(false);
          setEditingPack(null);
        }} 
        pack={editingPack}
        onUpdatePack={(p) => {
          if (onUpdatePack) onUpdatePack(p);
          setShowEditModal(false);
          setEditingPack(null);
        }}
        onDeletePack={(id) => {
          if (onDeletePack) onDeletePack(id);
          setShowEditModal(false);
          setEditingPack(null);
        }}
      />
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-72 flex-col bg-surface border-r border-outline-variant/20 p-6">
        <div className="flex items-center gap-4 mb-8 p-2">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-container bg-primary/5">
            <img 
              src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=600&auto=format&fit=crop" 
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center">
              <h2 className="text-sm font-bold text-on-surface">Simav Lezzet Sarayı</h2>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-primary font-semibold uppercase mt-0.5">
              <Leaf size={10} className="fill-primary" />
              Etki: Filiz
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          <NavItem 
            icon={LayoutDashboard} 
            label="Panel" 
            active={currentView === 'dashboard'} 
            onClick={() => setCurrentView('dashboard')}
          />
          <NavItem 
            icon={Store} 
            label="Mağazam" 
            active={currentView === 'store'}
            onClick={() => setCurrentView('store')}
          />
          <NavItem 
            icon={BarChart3} 
            label="Analizler" 
            active={currentView === 'analytics'}
            onClick={() => setCurrentView('analytics')}
          />
          <NavItem 
            icon={Wallet} 
            label="Kazançlar" 
            active={currentView === 'earnings'}
            onClick={() => setCurrentView('earnings')}
          />
          <NavItem 
            icon={Sparkles} 
            label="Görünürlük Artır" 
            active={currentView === 'visibility'}
            onClick={() => setCurrentView('visibility')}
          />
          <div className="mt-auto">
            <NavItem icon={Settings} label="Ayarlar" active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
          </div>
        </nav>
      </aside>

      {/* Main Dashboard area */}
      <main className="flex-1 overflow-y-auto bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-6 md:p-10 space-y-8"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function DashboardView({ 
  packs, 
  onAddPack, 
  setCurrentView 
}: { 
  packs: Pack[], 
  onAddPack: (p: Pack) => void, 
  setCurrentView: (view: string) => void 
}) {
  return (
    <>
      <header className="flex md:hidden justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold text-primary tracking-tight">GıdaKurtar</h1>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant bg-primary/5">
          <img 
            src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=600&auto=format&fit=crop" 
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Bugünkü Kazanç" 
          value="₺142.50" 
          icon={Tag} 
          trend="düne göre +12%" 
        />
        <StatCard 
          label="Önlenen Atık" 
          value="84 kg" 
          icon={Recycle} 
          variant="primary"
          subValue="210 kurtarılmış öğün"
        />
        <StatCard 
          label="Aktif Paketler" 
          value="12" 
          icon={Package} 
          variant="white"
          subValue="3 farklı kategoride"
        />
        <StatCard 
          label="Müşteri Memnuniyeti" 
          value="4.8" 
          icon={ShieldCheck} 
          variant="white"
          subValue="124 değerlendirme"
        />
      </section>

      {/* Analytics Section Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant/30">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest px-1">Satış Trendi (Haftalık)</h2>
            <div className="flex items-center gap-2 text-primary font-bold text-xs">
              <TrendingUp size={14} />
              <span>+18.4%</span>
            </div>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_DATA}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#006e1c" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#006e1c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#6f7a6b' }} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 800, color: '#006e1c' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#006e1c" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant/30">
          <h2 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest px-1 mb-6">Envanter Seviyeleri</h2>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INVENTORY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#171d16' }}
                  width={60}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                  {INVENTORY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Action Center */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CreatePackForm onAddPack={onAddPack} />
        </div>

        {/* Active Listings Column */}
        <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col gap-6">
          <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">Aktif Listelemeler</h2>
          
          <div className="space-y-4">
            {packs.slice(0, 3).map((pack) => (
              <ActiveListing 
                key={pack.id}
                title={pack.title} 
                time={pack.pickupTime} 
                price={`₺${pack.discountPrice}`}
                image={pack.imageUrl}
              />
            ))}
            
            {packs.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center p-8 rounded-xl bg-background/50 border-2 border-dashed border-outline-variant/50 opacity-60">
                <Package size={32} className="text-outline-variant mb-2" />
                <p className="text-[11px] font-medium text-on-surface-variant">Başka aktif paket yok.<br/>Üretimi artırmaya ne dersin?</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function StoreView({ 
  packs, 
  onOpenCreateModal, 
  onEditPack,
  setCurrentView 
}: { 
  packs: Pack[], 
  onOpenCreateModal: () => void, 
  onEditPack: (p: Pack) => void,
  setCurrentView: (view: string) => void 
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isEditingMode, setIsEditingMode] = useState(false);
  
  const filteredPacks = packs.filter(p => activeFilter === 'all' || p.category === activeFilter);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-on-surface">Mağazam</h2>
          <p className="text-on-surface-variant text-sm font-medium mt-1">Mağaza bilgilerinizi ve listelemelerinizi yönetin.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenCreateModal}
            className="px-6 py-2.5 bg-secondary text-white rounded-xl font-bold text-sm shadow-lg shadow-secondary/20 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <PlusCircle size={18} />
            Paket Oluştur
          </button>
          <button 
            onClick={() => setIsEditingMode(!isEditingMode)}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] ${
              isEditingMode 
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' 
                : 'bg-primary text-white shadow-lg shadow-primary/20'
            }`}
          >
            {isEditingMode ? '✓ Düzenlemeyi Kapat' : 'Düzenle / Yönet'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-surface p-8 rounded-3xl border border-outline-variant/30 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-40 h-40 rounded-3xl overflow-hidden bg-background border border-outline-variant/20 shrink-0 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover"
                  alt="Store"
                />
              </div>
              <div className="space-y-4 flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Mağaza Adı</label>
                    <div className="flex items-center gap-2">
                      <div className="text-md font-black">Simav Lezzet Sarayı</div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Kategori</label>
                    <div className="text-sm font-bold">Fırın / Tatlı / Manav</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Adres</label>
                  <div className="text-sm font-medium flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    Cumhuriyet Meydanı No:10, Simav, Kütahya
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-lg">Aktif Menü</h3>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                {['all', 'bakery', 'dessert', 'fruitveg', 'restaurant'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${
                      activeFilter === filter 
                        ? 'bg-primary text-white shadow-md shadow-primary/20' 
                        : 'bg-background text-on-surface-variant hover:bg-outline-variant/20'
                    }`}
                  >
                    {filter === 'all' ? 'Tümü' : filter === 'bakery' ? 'Fırın' : filter === 'dessert' ? 'Tatlı' : filter === 'fruitveg' ? 'Sebze & Meyve' : 'Yemekler'}
                  </button>
                ))}
              </div>
            </div>
            <div className="divide-y divide-outline-variant/10">
              {filteredPacks.length > 0 ? filteredPacks.map((pack) => (
                <div 
                  key={pack.id} 
                  onClick={() => onEditPack(pack)}
                  className="p-4 flex items-center gap-4 hover:bg-background/50 cursor-pointer group transition-all duration-200 border-l-4 border-transparent hover:border-primary"
                >
                  <img src={pack.imageUrl} className="w-16 h-16 rounded-xl object-cover" alt="" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{pack.title}</h4>
                      {isEditingMode && (
                        <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.5 rounded-full border border-amber-200 animate-pulse">
                          DÜZENLE
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-on-surface-variant font-medium">Stok: {pack.stockCount} adet | Teslimat: {pack.pickupTime}</p>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <div className="text-sm font-black text-primary">₺{pack.discountPrice.toFixed(2)}</div>
                      <div className="text-[10px] font-bold text-on-surface-variant opacity-60 line-through">₺{pack.originalPrice.toFixed(2)}</div>
                    </div>
                    <ChevronRight size={18} className="text-outline group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-on-surface-variant opacity-50 space-y-2">
                  <Package className="mx-auto" size={32} />
                  <p className="text-sm font-bold">Bu kategoride aktif paket bulunmuyor.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl shadow-primary/20 relative overflow-hidden group">
            <Globe className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-700" size={160} />
            <div className="relative z-10 space-y-6">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <LayoutDashboard size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black">Görünürlük Artır</h3>
                <p className="text-sm font-medium opacity-80 leading-relaxed">Paketlerinizi "Öne Çıkanlar" bölümüne ekleyerek %40 daha fazla kişiye ulaşın.</p>
              </div>
              <button 
                onClick={() => setCurrentView('visibility')}
                className="w-full py-3 bg-white text-primary rounded-xl font-extrabold text-sm hover:bg-white/95 transition-all text-center hover:scale-[1.01] active:scale-[0.98]"
              >
                Şimdi Dene
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-black tracking-tight text-on-surface">Analizler</h2>
        <p className="text-on-surface-variant text-sm font-medium mt-1">İşletmenizin performans verilerini detaylı inceleyin.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 flex flex-col justify-between h-32">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">Toplan Görüntülenme</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black font-mono">1.2K</span>
            <span className="text-xs font-bold text-primary flex items-center gap-1">+24% <TrendingUp size={14}/></span>
          </div>
        </div>
        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 flex flex-col justify-between h-32">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">Dönüşüm Oranı</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black font-mono">12.5%</span>
            <span className="text-xs font-bold text-primary flex items-center gap-1">+2.1% <TrendingUp size={14}/></span>
          </div>
        </div>
        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 flex flex-col justify-between h-32">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">İptal Oranı</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black font-mono">0.4%</span>
            <span className="text-xs font-bold text-secondary flex items-center gap-1">-1.2% <TrendingDown size={14}/></span>
          </div>
        </div>
      </div>

      <div className="bg-surface p-8 rounded-3xl border border-outline-variant/30">
        <h3 className="text-lg font-black mb-8">Kategori Bazlı Satışlar</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={INVENTORY_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#171d16' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6f7a6b' }} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                {INVENTORY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function EarningsView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-black tracking-tight text-on-surface">Kazançlar</h2>
        <p className="text-on-surface-variant text-sm font-medium mt-1">Ödemelerinizi ve finansal geçmişinizi takip edin.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-primary text-white p-10 rounded-[2.5rem] shadow-2xl shadow-primary/30 relative overflow-hidden">
          <div className="relative z-10 space-y-8">
             <div className="flex justify-between items-start">
               <div className="space-y-1">
                 <span className="text-xs font-bold uppercase tracking-widest opacity-70">Mevcut Bakiye</span>
                 <div className="text-5xl font-black">₺1,420.50</div>
               </div>
               <div className="p-3 bg-white/20 rounded-2xl">
                 <Wallet size={32} />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-6">
               <div className="p-4 bg-white/10 rounded-2xl">
                 <span className="text-[10px] font-bold uppercase opacity-60">Son Ödeme</span>
                 <div className="font-bold">₺840.00</div>
               </div>
               <div className="p-4 bg-white/10 rounded-2xl">
                 <span className="text-[10px] font-bold uppercase opacity-60">Gelecek Ödeme</span>
                 <div className="font-bold">15 May 2026</div>
               </div>
             </div>
             <button className="w-full py-4 bg-white text-primary rounded-2xl font-black tracking-tight text-sm shadow-lg shadow-black/10">
               Hesabına Aktar
             </button>
          </div>
          <div className="absolute top-0 right-0 p-8">
            <ArrowUpRight size={120} className="opacity-10 rotate-12" />
          </div>
        </div>

        <div className="bg-surface rounded-3xl border border-outline-variant/30 p-8 space-y-6">
          <h3 className="font-black text-lg flex items-center gap-3">
             <CreditCard className="text-primary" />
             Banka Hesabı
          </h3>
          <div className="p-6 bg-background rounded-2xl border border-outline-variant/20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="w-8" alt="" />
              </div>
              <div>
                <div className="text-sm font-bold">TR42 •••• •••• 4242</div>
                <div className="text-[10px] font-medium text-on-surface-variant">Ana Ödeme Hesabı</div>
              </div>
            </div>
            <button className="text-xs font-bold text-primary">Değiştir</button>
          </div>
          <div className="p-6 bg-primary/5 rounded-2xl flex gap-3 text-xs font-medium text-on-surface-variant leading-relaxed">
            <ShieldCheck size={16} className="text-primary shrink-0" />
            Kazançlarınız her Cuma günü otomatik olarak tanımlı hesabınıza aktarılır.
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-3xl border border-outline-variant/30 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center">
          <h3 className="font-black text-lg flex items-center gap-2">
            <History size={20} className="text-on-surface-variant" />
            İşlem Geçmişi
          </h3>
          <button className="text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-1">
            Filtrele <ChevronRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Tarih</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Açıklama</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Tutar</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              <TransactionRow date="12 May 2026" desc="Sipariş #42901 - Sebze Paketi" amount="+₺25.00" status="Tamamlandı" />
              <TransactionRow date="12 May 2026" desc="Sipariş #42900 - Ekmek Sepeti" amount="+₺12.50" status="Tamamlandı" />
              <TransactionRow date="11 May 2026" desc="Sipariş #42898 - Tatlı Kutusu" amount="+₺20.00" status="Tamamlandı" />
              <TransactionRow date="10 May 2026" desc="Haftalık Ödeme Başlatıldı" amount="-₺840.00" status="Beklemede" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TransactionRow({ date, desc, amount, status }: any) {
  return (
    <tr className="hover:bg-background/30 transition-colors">
      <td className="px-6 py-4 text-xs font-bold text-on-surface-variant">{date}</td>
      <td className="px-6 py-4 text-sm font-bold text-on-surface">{desc}</td>
      <td className={`px-6 py-4 text-sm font-black ${amount.startsWith('+') ? 'text-primary' : 'text-on-surface'}`}>{amount}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${
          status === 'Tamamlandı' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
        }`}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function CreatePackModal({ isOpen, onClose, onAddPack }: { isOpen: boolean, onClose: () => void, onAddPack: (p: Pack) => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-surface w-full max-w-xl rounded-[1.75rem] overflow-hidden shadow-2xl"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-black">Yeni Paket Oluştur</h2>
                <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
                  <ChevronRight size={20} className="rotate-90" />
                </button>
              </div>
              <CreatePackForm onAddPack={onAddPack} isModal={true} onClose={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CreatePackForm({ 
  onAddPack, 
  isModal = false, 
  onClose 
}: { 
  onAddPack: (p: Pack) => void, 
  isModal?: boolean, 
  onClose?: () => void 
}) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'bakery',
    pickupTime: '',
    stockCount: '',
    originalValue: '',
    discountValue: '',
    customImageUrl: ''
  });
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Auto selected cover images based on category
  const getCategoryPresetImage = (category: string) => {
    switch (category) {
      case 'bakery':
        return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop';
      case 'dessert':
        return 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop';
      case 'fruitveg':
        return 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop';
      case 'market':
        return 'https://images.unsplash.com/photo-1543168256-418811576931?q=80&w=800&auto=format&fit=crop';
      case 'cafe':
        return 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop';
      case 'restaurant':
        return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop';
      default:
        return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.pickupTime || !formData.stockCount || !formData.originalValue || !formData.discountValue) return;

    const originalPrice = parseFloat(formData.originalValue);
    const discountPrice = parseFloat(formData.discountValue);
    const discountPercentage = Math.round((1 - (discountPrice / originalPrice)) * 100);

    const imageUrl = formData.customImageUrl.trim() || getCategoryPresetImage(formData.category);

    const newPack: Pack = {
      id: 'pack-' + Math.random().toString(36).substr(2, 9),
      title: formData.title,
      storeName: 'Simav Lezzet Sarayı',
      originalPrice,
      discountPrice,
      discountPercentage: discountPercentage > 0 ? discountPercentage : 50,
      distance: '0.0 mi',
      stockCount: parseInt(formData.stockCount),
      pickupTime: formData.pickupTime,
      category: formData.category,
      imageUrl,
    };

    onAddPack(newPack);
    setFormData({
      title: '',
      category: 'bakery',
      pickupTime: '',
      stockCount: '',
      originalValue: '',
      discountValue: '',
      customImageUrl: ''
    });

    // Show success feedback toast
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      if (isModal && onClose) {
        onClose();
      }
    }, 1200);
  };

  const formFields = (
    <div className={isModal ? 'space-y-4' : 'space-y-6'}>
      {/* Title input */}
      <div className="space-y-1.5">
        <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Paket Başlığı</label>
        <div className="relative">
          <Package size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
          <input 
            required
            type="text" 
            placeholder="örn., Günün Sonu Sürpriz Karışık Tatlı Paketi" 
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold ${isModal ? 'h-12' : 'h-14'}`}
          />
        </div>
      </div>

      {/* Category selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1 block mb-1">Kategori Seçimi</label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {[
            { id: 'bakery', name: 'Fırın' },
            { id: 'dessert', name: 'Tatlı' },
            { id: 'fruitveg', name: 'Manav' },
            { id: 'market', name: 'Market' },
            { id: 'cafe', name: 'Kafe' },
            { id: 'restaurant', name: 'Restoran' }
          ].map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setFormData({ ...formData, category: cat.id })}
              className={`py-2 px-1 rounded-lg border transition-all text-[11px] font-bold text-center ${
                formData.category === cat.id
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/15'
                  : 'bg-background border-outline-variant/30 text-on-surface-variant hover:bg-outline-variant/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Row for Pickup Time and Stock count */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Teslim Saat Aralığı</label>
          <div className="relative">
            <Clock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
            <input 
              required
              type="text" 
              placeholder="örn., 18:30 - 20:30" 
              value={formData.pickupTime}
              onChange={e => setFormData({ ...formData, pickupTime: e.target.value })}
              className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold ${isModal ? 'h-12' : 'h-14'}`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Stok Adedi</label>
          <div className="relative">
            <PlusCircle size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
            <input 
              required
              type="number" 
              min="1"
              placeholder="örn., 5" 
              value={formData.stockCount}
              onChange={e => setFormData({ ...formData, stockCount: e.target.value })}
              className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold ${isModal ? 'h-12' : 'h-14'}`}
            />
          </div>
        </div>
      </div>

      {/* Row for Original Price & Discounted Price */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Orijinal Değeri (₺)</label>
          <div className="relative">
            <Tag size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
            <input 
              required
              type="number" 
              step="0.01"
              min="0.1"
              placeholder="örn., 60.00" 
              value={formData.originalValue}
              onChange={e => setFormData({ ...formData, originalValue: e.target.value })}
              className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold ${isModal ? 'h-12' : 'h-14'}`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Rezervasyon Fiyatı (₺)</label>
          <div className="relative">
            <Tag size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
            <input 
              required
              type="number" 
              step="0.01"
              min="0.1"
              placeholder="örn., 18.00" 
              value={formData.discountValue}
              onChange={e => setFormData({ ...formData, discountValue: e.target.value })}
              className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 focus:text-primary transition-all text-sm font-semibold text-primary ${isModal ? 'h-12' : 'h-14'}`}
            />
          </div>
        </div>
      </div>

      {/* Image selection and Custom URL override option */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Kapak Görsel Linki (Opsiyonel)</label>
        </div>
        <div className="relative">
          <Store size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
          <input 
            type="url" 
            placeholder="https://images.unsplash.com/... (Görsel Adresi)" 
            value={formData.customImageUrl}
            onChange={e => setFormData({ ...formData, customImageUrl: e.target.value })}
            className={`w-full pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold ${isModal ? 'h-12' : 'h-14'}`}
          />
        </div>
      </div>

      <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-outline-variant/20 ${isModal ? 'mt-2' : 'mt-4'}`}>
        <label className="flex items-center gap-3 cursor-pointer group shrink-0">
          <input type="checkbox" className="sr-only peer" defaultChecked />
          <div className="w-10 h-6 bg-outline-variant rounded-full peer peer-checked:bg-primary transition-all relative">
            <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-all peer-checked:translate-x-4" />
          </div>
          <span className="text-[11px] font-black text-on-surface-variant group-hover:text-on-surface transition-colors">Hemen Yayına Al</span>
        </label>

        <div className="flex gap-3 w-full sm:w-auto">
          {isModal && onClose && (
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 sm:flex-initial h-11 px-5 bg-background hover:bg-outline-variant/10 text-on-surface-variant rounded-xl font-bold uppercase text-xs transition-all"
            >
              Vazgeç
            </button>
          )}
          <motion.button 
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className={`flex-1 sm:flex-initial px-6 bg-primary hover:bg-primary/95 text-white rounded-xl font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-primary/10 transition-all hover:scale-[1.01] active:scale-[0.97] ${isModal ? 'h-11 text-xs' : 'h-14 text-sm'}`}
          >
            <PlusCircle size={16} />
            Paketi Yayınla
          </motion.button>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="relative overflow-hidden">
        <AnimatePresence>
          {showSuccessToast && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-x-0 top-0 bg-primary text-white p-4 text-center text-xs font-black uppercase tracking-widest z-50 flex items-center justify-center gap-2 rounded-xl shadow-lg"
            >
              <Leaf size={16} className="animate-bounce" />
              Paketiniz Başarıyla Oluşturuldu! 🚀
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="p-1">
          {formFields}
        </form>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-2xl p-8 shadow-sm border border-outline-variant/30 relative overflow-hidden">
      {/* Success Notification overlay */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-x-0 top-0 bg-primary text-white p-4 text-center text-xs font-black uppercase tracking-widest z-50 flex items-center justify-center gap-2"
          >
            <Leaf size={16} className="animate-bounce" />
            Paketiniz Başarıyla Oluşturuldu ve Canlı Yayına Alındı! 🚀
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-outline-variant/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight">Sürpriz Paket Oluştur</h2>
          <p className="text-xs text-on-surface-variant font-medium mt-1">İsrafı azaltacak yeni taze paketleri hemen müşterilere sunun.</p>
        </div>
        <span className="bg-secondary-container/50 text-secondary border border-secondary/20 font-black text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0">
          Simav Lezzet Sarayı
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        {formFields}
      </form>
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-bold transition-all ${
        active 
          ? 'bg-secondary text-white shadow-lg shadow-secondary/20' 
          : 'text-on-surface-variant hover:bg-background'
      }`}
    >
      <Icon size={20} className={active ? 'fill-white/20' : ''} />
      {label}
    </button>
  );
}

function ActiveListing({ title, time, price, image }: { title: string, time: string, price: string, image: string, key?: string }) {
  return (
    <div className="p-3 bg-background rounded-xl flex gap-4 items-center border border-transparent hover:border-primary/20 transition-all cursor-pointer group">
      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-on-surface truncate">{title}</h4>
        <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{time}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-bold text-primary">{price}</span>
          <span className="bg-primary/10 text-primary text-[8px] font-black px-1.5 py-0.5 rounded uppercase">Canlı</span>
        </div>
      </div>
    </div>
  );
}

function StoreProfileView() {
  const [storeData, setStoreData] = useState({
    name: 'Simav Lezzet Sarayı',
    category: 'Fırın / Tatlı / Manav',
    owner: 'Tuğba Öz',
    phone: '+90 555 123 4567',
    address: 'Cumhuriyet Meydanı No:10, Simav, Kütahya',
    workingHours: '08:00 - 22:00',
    description: 'Her gün taze simitler, poğaçalar ve geleneksel ev yapımı tatlılar ile israfı önleyerek hem doğaya katkı sağlıyoruz hem de cebinizi koruyoruz.',
    instaAccount: 'simav_lezzeti_sarayi'
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <header>
        <h2 className="text-3xl font-black tracking-tight text-on-surface">İşletme Profili & Ayarlar</h2>
        <p className="text-on-surface-variant text-sm font-medium mt-1">GıdaKurtar platformundaki iş ortağı profilinizi ve iletişim bilgilerinizi özelleştirin.</p>
      </header>

      {/* Profile banner & impact badge element */}
      <div className="bg-surface rounded-3xl border border-outline-variant/30 overflow-hidden shadow-sm">
        <div className="h-40 bg-gradient-to-r from-secondary/30 to-primary/30 relative">
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-primary/20 flex items-center gap-1">
            <Leaf size={12} className="fill-primary" />
            DOĞA DOSTU ORTAK
          </div>
        </div>
        <div className="px-8 pb-8 relative">
          {/* Circular Store avatar icon relative offset */}
          <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-surface bg-background shadow-xl absolute -top-12 left-8">
            <img 
              src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=200&auto=format&fit=crop" 
              className="w-full h-full object-cover" 
              alt="Store Logo" 
            />
          </div>
          <div className="pt-16 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black text-on-surface">{storeData.name}</h3>
              <p className="text-sm font-bold text-primary flex items-center gap-1.5 mt-0.5">
                <Store size={14} /> {storeData.category}
              </p>
            </div>
            {/* Impact score cards */}
            <div className="flex gap-3">
              <div className="bg-background px-4 py-2.5 rounded-2xl border border-outline-variant/10 text-center">
                <span className="text-[9px] font-black uppercase tracking-wider text-outline block">Toplam Etki Puanı</span>
                <span className="text-base font-black text-secondary">🌱 2,100 Puan</span>
              </div>
              <div className="bg-background px-4 py-2.5 rounded-2xl border border-outline-variant/10 text-center">
                <span className="text-[9px] font-black uppercase tracking-wider text-outline block">Kurtarılan Öğün</span>
                <span className="text-base font-black text-primary">🛍️ 210 Adet</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Form container */}
        <div className="md:col-span-2">
          <form onSubmit={handleSave} className="bg-surface rounded-3xl p-8 border border-outline-variant/30 shadow-sm space-y-6">
            <h4 className="font-extrabold text-lg border-b border-outline-variant/20 pb-4">Profil Bilgileri</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">İşletme Adı</label>
                <input 
                  type="text"
                  value={storeData.name}
                  onChange={e => setStoreData({...storeData, name: e.target.value})}
                  className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Sektör / Kategori</label>
                <input 
                  type="text"
                  value={storeData.category}
                  onChange={e => setStoreData({...storeData, category: e.target.value})}
                  className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Yetkili Kişi</label>
                <input 
                  type="text"
                  value={storeData.owner}
                  onChange={e => setStoreData({...storeData, owner: e.target.value})}
                  className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Telefon Numarası</label>
                <input 
                  type="tel"
                  value={storeData.phone}
                  onChange={e => setStoreData({...storeData, phone: e.target.value})}
                  className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Mağaza Açıklaması</label>
              <textarea 
                rows={3}
                value={storeData.description}
                onChange={e => setStoreData({...storeData, description: e.target.value})}
                className="w-full p-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Çalışma Saatleri</label>
                <input 
                  type="text"
                  value={storeData.workingHours}
                  onChange={e => setStoreData({...storeData, workingHours: e.target.value})}
                  className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Instagram Hesabı</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-outline">@</span>
                  <input 
                    type="text"
                    value={storeData.instaAccount}
                    onChange={e => setStoreData({...storeData, instaAccount: e.target.value})}
                    className="w-full h-12 pl-8 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Adres Bilgisi</label>
              <input 
                type="text"
                value={storeData.address}
                onChange={e => setStoreData({...storeData, address: e.target.value})}
                className="w-full h-12 px-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 text-sm font-semibold"
              />
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
              <div className="text-xs text-primary font-bold">
                {isSaved && '✓ Değişiklikler Kaydedildi'}
              </div>
              <button 
                type="submit"
                className="px-8 h-12 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-primary/95 transition-all shadow-lg shadow-primary/10 hover:scale-[1.02] active:scale-[0.98]"
              >
                Bilgileri Güncelle
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Panels */}
        <div className="space-y-6">
          <div className="bg-surface rounded-3xl p-6 border border-outline-variant/30 shadow-sm space-y-4">
            <h5 className="font-extrabold text-sm uppercase tracking-wider text-outline border-b border-outline-variant/10 pb-2">Hızlı Destek & İletişim</h5>
            <div className="text-xs font-medium text-on-surface-variant space-y-3 leading-relaxed">
              <p>İşletme paneliyle ilgili bir sorunuz mu var? Destek ekibimize 7/24 ulaşabilirsiniz.</p>
              <div className="p-3 bg-background rounded-xl border border-outline-variant/10 space-y-1">
                <span className="font-extrabold text-[10px] text-primary uppercase block">Destek Hattı</span>
                <span className="font-bold text-on-surface">destek@gidakurtar.org</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VisibilityView({ packs }: { packs: Pack[] }) {
  const [boostedPackIds, setBoostedPackIds] = useState<string[]>([]);
  const [activeCampaigns, setActiveCampaigns] = useState<string[]>([]);
  const [activeNotifications, setActiveNotifications] = useState<boolean>(false);
  const [notificationCount, setNotificationCount] = useState<number>(0);
  const [showToast, setShowToast] = useState<string | null>(null);

  const toggleBoost = (packId: string) => {
    const isAdded = !boostedPackIds.includes(packId);
    if (isAdded) {
      setBoostedPackIds(prev => [...prev, packId]);
      triggerToast("Seçilen paket başarıyla ÖNE ÇIKARILDI! Müşteri haritasında ve listesinin en başında öncelikli gösterilecektir. ⭐");
    } else {
      setBoostedPackIds(prev => prev.filter(id => id !== packId));
      triggerToast("Paket öne çıkanlar listesinden çıkarıldı.");
    }
  };

  const toggleCampaign = (campaignId: string) => {
    const isAdded = !activeCampaigns.includes(campaignId);
    if (isAdded) {
      setActiveCampaigns(prev => [...prev, campaignId]);
      triggerToast("Kampanya başarıyla aktifleştirildi! Haftalık görünürlük bütçeniz devreye girdi. 🚀");
    } else {
      setActiveCampaigns(prev => prev.filter(id => id !== campaignId));
      triggerToast("Görünürlük kampanyası duraklatıldı.");
    }
  };

  const triggerToast = (msg: string) => {
    setShowToast(msg);
  };

  const sendLocalPush = () => {
    if (activeNotifications && notificationCount > 0) {
      setActiveNotifications(false);
      setNotificationCount(0);
      return;
    }
    setActiveNotifications(true);
    triggerToast("Simav bölgesindeki çevre dostu kullanıcılara anlık bildirim paketi hazırlanıyor... 🎯");
    
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 32) + 12;
      if (current >= 264) {
        setNotificationCount(264);
        clearInterval(interval);
        triggerToast("Harika! 264 Simav sakinine anlık bildirim ulaştırıldı. Geri dönüşler yakında başlar! 🔔");
      } else {
        setNotificationCount(current);
      }
    }, 150);
  };

  const totalExtraReach = (boostedPackIds.length * 45) + (activeCampaigns.length * 120) + (notificationCount > 0 ? 264 : 0);
  const extraViewsPercent = (boostedPackIds.length * 15) + (activeCampaigns.length * 30) + (notificationCount > 0 ? 40 : 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl relative">
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 right-4 md:right-10 z-50 bg-neutral-900 text-white p-4 rounded-2xl shadow-2xl max-w-md border border-white/10 flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary">
              <Sparkles size={16} />
            </div>
            <div className="flex-1">
              <h5 className="text-xs font-black uppercase tracking-wider text-primary">Sistem Geri Bildirimi</h5>
              <p className="text-xs text-neutral-300 font-semibold mt-0.5 leading-relaxed">{showToast}</p>
            </div>
            <button 
              onClick={() => setShowToast(null)} 
              className="text-neutral-400 hover:text-white text-xs font-bold px-1"
            >
              Kapat
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 font-black px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-2">
            ÖNE ÇIKAR
          </span>
          <h2 className="text-3xl font-black tracking-tight text-on-surface">Görünürlük Artırma Merkezi</h2>
          <p className="text-on-surface-variant text-sm font-medium mt-1">
            Müşteri uygulaması ana sayfalarında taze ürünlerinizi simit, poğaça fırın sepetinizi en üstte konumlandırın.
          </p>
        </div>
        
        <div className="bg-surface border border-outline-variant/30 p-4 rounded-2xl flex items-center gap-3 shadow-sm shrink-0">
          <Rocket className="text-primary animate-pulse" size={24} />
          <div>
            <div className="text-[10px] font-black text-outline uppercase tracking-wider">Mevcut Boost Gücü</div>
            <div className="text-md font-black text-on-surface">%{100 + extraViewsPercent} Görünürlük</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 relative overflow-hidden flex flex-col justify-between h-36">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">Seçilen Öne Çıkan Paket</span>
          <div>
            <span className="text-3xl font-black font-mono text-primary">{boostedPackIds.length}</span>
            <span className="text-xs font-bold text-on-surface-variant block mt-1">Gıda kurtarmaya öncelikli çağrı</span>
          </div>
        </div>
        
        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 relative overflow-hidden flex flex-col justify-between h-36">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">Anlık Potansiyel Ekstra Erişim</span>
          <div>
            <span className="text-3xl font-black font-mono text-secondary">+{totalExtraReach}</span>
            <span className="text-xs font-bold text-on-surface-variant block mt-1">Yerel kullanıcılara doğrudan erişim</span>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-3xl border border-outline-variant/30 relative overflow-hidden flex flex-col justify-between h-36">
          <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant text-primary">Reklam & Boost Statüsü</span>
          <div>
            <span className="text-lg font-extrabold text-on-surface flex items-center gap-1.5">
              {activeCampaigns.length > 0 || notificationCount > 0 ? '🟢 KAMPANYA AKTİF' : '⚪ HAREKET BEKLİYOR'}
            </span>
            <span className="text-xs font-bold text-on-surface-variant block mt-1">Boost gücünüzü aktif edin</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface rounded-3xl p-8 border border-outline-variant/30 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-black text-on-surface">Paketlerinizi Öne Çıkarın</h3>
              <p className="text-xs text-on-surface-variant font-medium mt-1">
                Aşağıdaki aktif paketlerinizden istediklerinizi öne çıkararak müşterilerinizin arama listelerinin en tepesine yerleştirebilirsiniz.
              </p>
            </div>

            <div className="divide-y divide-outline-variant/10">
              {packs.length > 0 ? packs.map((pack) => {
                const isBoosted = boostedPackIds.includes(pack.id);
                return (
                  <div key={pack.id} className="py-4 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-background relative border border-outline-variant/10 shrink-0">
                        <img src={pack.imageUrl} className="w-full h-full object-cover" alt="" />
                        {isBoosted && (
                          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                            <Sparkles size={20} className="text-white drop-shadow-md" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-on-surface leading-tight">{pack.title}</h4>
                          {isBoosted && (
                            <span className="bg-primary/10 text-primary text-[8px] font-black px-1.5 py-0.5 rounded-full border border-primary/20 tracking-wider">
                              ÖNE ÇIKAN ⭐
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-on-surface-variant font-medium mt-0.5">Süreç: {pack.pickupTime} | Stok: {pack.stockCount} Çanta</p>
                        <p className="text-[11px] font-bold text-primary mt-0.5">Yarım Fiyatı: ₺{pack.discountPrice.toFixed(2)}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBoost(pack.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                        isBoosted 
                          ? 'bg-primary text-white border-primary shadow-md shadow-primary/10' 
                          : 'bg-background hover:bg-outline-variant/10 text-on-surface border-outline-variant/40'
                      }`}
                    >
                      {isBoosted ? '✓ Öne Çıkarıldı' : 'Öne Çıkar'}
                    </button>
                  </div>
                );
              }) : (
                <div className="py-12 text-center text-on-surface-variant opacity-60 space-y-3">
                  <Package className="mx-auto text-outline-variant" size={40} />
                  <p className="text-sm font-extrabold">Henüz satışta bir paketiniz bulunmuyor.</p>
                  <p className="text-xs font-medium max-w-xs mx-auto">Görünürlük artırmak için öncelikle "Panel" sayfasından yeni bir sürpriz paket oluşturmalısınız.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-black text-on-surface">Hızlı Görünürlük Kampanyaları</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="bg-surface rounded-3xl p-6 border border-outline-variant/30 flex flex-col justify-between hover:border-primary/40 transition-all shadow-sm group">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-on-surface leading-tight group-hover:text-primary transition-colors">Simav'ın Yıldızı Reklamı</h4>
                    <p className="text-xs font-medium text-on-surface-variant mt-1 leading-relaxed">
                      Uygulama ana ekranında dükkanınızı "Haftanın Doğa Dostu Ortakları" dev banner kaydırıcısına taşır.
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-outline-variant/10 flex items-center justify-between gap-4 mt-6">
                  <span className="text-[10px] font-black tracking-widest text-primary uppercase">+30% Gösterim</span>
                  <button 
                    type="button"
                    onClick={() => toggleCampaign('simav-star')}
                    className={`px-4 h-9 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                      activeCampaigns.includes('simav-star')
                        ? 'bg-primary text-white' 
                        : 'bg-black text-white hover:bg-neutral-800'
                    }`}
                  >
                    {activeCampaigns.includes('simav-star') ? '✓ Aktif' : 'Kampanya Başlat'}
                  </button>
                </div>
              </div>

              <div className="bg-surface rounded-3xl p-6 border border-outline-variant/30 flex flex-col justify-between hover:border-primary/40 transition-all shadow-sm group">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-on-surface leading-tight group-hover:text-secondary transition-colors">Sıfır Atık Şampiyonu Rozeti</h4>
                    <p className="text-xs font-medium text-on-surface-variant mt-1 leading-relaxed">
                      Sıfır atık taahhüdünüze özel yeşil rozet kazanarak müşteri haritasında göz alıcı parlak ikonla görünün.
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-outline-variant/10 flex items-center justify-between gap-4 mt-6">
                  <span className="text-[10px] font-black tracking-widest text-secondary uppercase">Premium Harita Ekranı</span>
                  <button 
                    type="button"
                    onClick={() => toggleCampaign('zero-waste-badge')}
                    className={`px-4 h-9 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                      activeCampaigns.includes('zero-waste-badge')
                        ? 'bg-secondary text-white' 
                        : 'bg-black text-white hover:bg-neutral-800'
                    }`}
                  >
                    {activeCampaigns.includes('zero-waste-badge') ? '✓ Aktif' : 'Rozeti Al'}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-6 border border-white/10 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute right-2 top-2 text-white/5 pointer-events-none">
              <Bell size={180} />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center text-primary">
                  <Bell size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest">Çevresel Bildirim At</h4>
                  <span className="text-[9px] font-bold text-primary tracking-widest block uppercase">Coğrafi Bildirim</span>
                </div>
              </div>

              <p className="text-xs font-medium text-neutral-300 leading-relaxed">
                Taze poğaça ve fırından yeni çıkan sıcak simit sepetlerini hemen satmak mı istiyorsunuz? Çevredeki aktif 300+ kullanıcıya doğrudan anlık push bildirim gönderin!
              </p>

              {activeNotifications && (
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span>Ulaşan Kişi Sayısı:</span>
                    <span className="text-primary tracking-wider font-mono font-black">{notificationCount} / 264</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-150" 
                      style={{ width: `${(notificationCount / 264) * 100}%` }}
                    />
                  </div>
                  {notificationCount >= 264 && (
                    <div className="text-[10px] text-green-400 font-extrabold flex items-center gap-1">
                      <CheckCircle size={12} /> TÜM BİLDİRİMLER BAŞARIYLA TESLİM EDİLDİ
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={sendLocalPush}
                className={`w-full py-3.5 rounded-2xl font-black uppercase text-xs tracking-wider transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 ${
                  activeNotifications && notificationCount < 264
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary/95'
                }`}
              >
                <Users size={16} />
                {activeNotifications 
                  ? (notificationCount >= 264 ? 'Yeniden Gönder' : 'Gönderiliyor...') 
                  : 'Çevreye Anlık Bildirim Gönder'
                }
              </button>
            </div>
          </div>

          <div className="bg-surface rounded-3xl p-6 border border-outline-variant/30 shadow-sm space-y-4">
            <h5 className="font-extrabold text-xs uppercase tracking-wider text-outline border-b border-outline-variant/10 pb-2">Kampanya İpucu</h5>
            <div className="text-xs font-medium text-on-surface-variant space-y-3 leading-relaxed">
              <p>Müşteri uygulamamızdaki araştırmalarımıza göre, akşamüstü saatlerinde (17:00 - 19:00 arası) gönderilen anlık bildirimlerin taze simit/poğaça sepetlerinin tükenmesine etkisi **%74 daha yüksektir**.</p>
              <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                <span className="font-black text-[9px] text-primary uppercase block">💡 Öneri</span>
                <span className="font-bold text-on-surface">Paket teslim aralığından 1 saat önce boost kampanyası açın.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditPackModal({ 
  isOpen, 
  onClose, 
  pack, 
  onUpdatePack, 
  onDeletePack 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  pack: Pack | null, 
  onUpdatePack: (p: Pack) => void,
  onDeletePack: (id: string) => void 
}) {
  if (!pack) return null;
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-surface w-full max-w-2xl rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <div className="p-8 max-h-[90vh] overflow-y-auto no-scrollbar">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black">Paketi Düzenle / Yönet</h2>
                <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
                  <ChevronRight size={24} className="rotate-90" />
                </button>
              </div>
              <EditPackForm pack={pack} onUpdatePack={onUpdatePack} onDeletePack={onDeletePack} onClose={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function EditPackForm({ 
  pack, 
  onUpdatePack, 
  onDeletePack, 
  onClose 
}: { 
  pack: Pack, 
  onUpdatePack: (p: Pack) => void, 
  onDeletePack: (id: string) => void, 
  onClose: () => void 
}) {
  const [formData, setFormData] = useState({
    title: pack.title,
    category: pack.category || 'bakery',
    pickupTime: pack.pickupTime,
    stockCount: pack.stockCount.toString(),
    originalValue: pack.originalPrice.toString(),
    discountValue: pack.discountPrice.toString(),
    customImageUrl: pack.imageUrl
  });
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const getCategoryPresetImage = (category: string) => {
    switch (category) {
      case 'bakery':
        return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop';
      case 'dessert':
        return 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop';
      case 'fruitveg':
        return 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop';
      case 'market':
        return 'https://images.unsplash.com/photo-1543168256-418811576931?q=80&w=800&auto=format&fit=crop';
      case 'cafe':
        return 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop';
      case 'restaurant':
        return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop';
      default:
        return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.pickupTime || !formData.stockCount || !formData.originalValue || !formData.discountValue) return;

    const originalPrice = parseFloat(formData.originalValue);
    const discountPrice = parseFloat(formData.discountValue);
    const discountPercentage = Math.round((1 - (discountPrice / originalPrice)) * 100);

    const imageUrl = formData.customImageUrl.trim() || getCategoryPresetImage(formData.category);

    const updatedPack: Pack = {
      ...pack,
      title: formData.title,
      originalPrice,
      discountPrice,
      discountPercentage: discountPercentage > 0 ? discountPercentage : 50,
      stockCount: parseInt(formData.stockCount),
      pickupTime: formData.pickupTime,
      category: formData.category as any,
      imageUrl,
    };

    onUpdatePack(updatedPack);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      onClose();
    }, 1200);
  };

  const handleDelete = () => {
    if (confirm('Bu paketi silmek istediğinizden emin misiniz?')) {
      onDeletePack(pack.id);
      onClose();
    }
  };

  return (
    <div className="bg-surface rounded-2xl relative overflow-hidden">
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-x-0 top-0 bg-primary text-white p-4 text-center text-xs font-black uppercase tracking-widest z-50 flex items-center justify-center gap-2"
          >
            <Leaf size={16} className="animate-bounce" />
            Paket Başarıyla Güncellendi! 🚀
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Paket Başlığı</label>
          <div className="relative">
            <Package size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
            <input 
              required
              type="text" 
              placeholder="örn., Günün Sonu Sürpriz Karışık Tatlı Paketi" 
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1 block mb-2">Kategori Seçimi</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {[
              { id: 'bakery', name: 'Fırın' },
              { id: 'dessert', name: 'Tatlı' },
              { id: 'fruitveg', name: 'Manav' },
              { id: 'market', name: 'Market' },
              { id: 'cafe', name: 'Kafe' },
              { id: 'restaurant', name: 'Restoran' }
            ].map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setFormData({ ...formData, category: cat.id })}
                className={`py-3 px-2 rounded-xl border transition-all text-xs font-bold text-center ${
                  formData.category === cat.id
                    ? 'bg-primary border-primary text-white shadow-md shadow-primary/15'
                    : 'bg-background border-outline-variant/30 text-on-surface-variant hover:bg-outline-variant/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Teslim Saat Aralığı</label>
            <div className="relative">
              <Clock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
              <input 
                required
                type="text" 
                placeholder="örn., 18:30 - 20:30" 
                value={formData.pickupTime}
                onChange={e => setFormData({ ...formData, pickupTime: e.target.value })}
                className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Stok Adedi</label>
            <div className="relative">
              <PlusCircle size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
              <input 
                required
                type="number" 
                min="1"
                placeholder="örn., 5" 
                value={formData.stockCount}
                onChange={e => setFormData({ ...formData, stockCount: e.target.value })}
                className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Orijinal Değeri (₺)</label>
            <div className="relative">
              <Tag size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
              <input 
                required
                type="number" 
                step="0.01"
                min="0.1"
                placeholder="örn., 60.00" 
                value={formData.originalValue}
                onChange={e => setFormData({ ...formData, originalValue: e.target.value })}
                className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">İndirimli Rezervasyon Fiyatı (₺)</label>
            <div className="relative">
              <Tag size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                required
                type="number" 
                step="0.01"
                min="0.1"
                placeholder="örn., 18.00" 
                value={formData.discountValue}
                onChange={e => setFormData({ ...formData, discountValue: e.target.value })}
                className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 focus:text-primary transition-all text-sm font-semibold text-primary"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest px-1">Özel Kapak Görsel Linki (Opsiyonel)</label>
          <div className="relative">
            <Store size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
            <input 
              type="url" 
              placeholder="https://images.unsplash.com/... (Görsel Adresi)" 
              value={formData.customImageUrl}
              onChange={e => setFormData({ ...formData, customImageUrl: e.target.value })}
              className="w-full h-14 pl-12 pr-4 bg-background rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-sm font-semibold"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-outline-variant/20">
          <button 
            type="button" 
            onClick={handleDelete}
            className="w-full sm:w-auto h-14 px-8 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
          >
            Paketi Sil
          </button>

          <div className="flex gap-4 w-full sm:w-auto">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 sm:flex-initial h-14 px-6 bg-background hover:bg-outline-variant/10 text-on-surface-variant rounded-xl font-bold uppercase text-xs transition-all"
            >
              Vazgeç
            </button>
            <button 
              type="submit" 
              className="flex-1 sm:flex-initial h-14 px-8 bg-primary hover:bg-primary/95 text-white rounded-xl font-black uppercase tracking-wider shadow-lg shadow-primary/10 transition-all"
            >
              Değişiklikleri Kaydet
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
