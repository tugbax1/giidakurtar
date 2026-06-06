import { motion } from 'motion/react';
import { Home, Compass, ShoppingBag, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Ana Sayfa', icon: Home },
    { id: 'explore', label: 'Keşfet', icon: Compass },
    { id: 'packs', label: 'Paketlerim', icon: ShoppingBag, badge: 1 },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/20 px-4 pt-2 pb-6 flex justify-around items-center z-50">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-300 ${
              isActive ? 'bg-primary-container/20 text-primary' : 'text-on-surface-variant'
            }`}
          >
            <div className="relative">
              <Icon size={24} className={`${isActive ? 'fill-primary/20' : ''}`} />
              {tab.badge && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white" />
              )}
            </div>
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tight">{tab.label}</span>
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary/10 rounded-2xl -z-10"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
