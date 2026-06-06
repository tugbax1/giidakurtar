import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, User, Store, ArrowRight, Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (mode: 'customer' | 'business') => void;
}

type AuthView = 'role-select' | 'login' | 'register';

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [view, setView] = useState<AuthView>('role-select');
  const [mode, setMode] = useState<'customer' | 'business'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin(mode);
    }, 1000);
  };

  const handleRoleSelect = (selectedMode: 'customer' | 'business') => {
    setMode(selectedMode);
    setView('login');
  };

  return (
    <div className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <AnimatePresence mode="wait">
          {view === 'role-select' ? (
            <motion.div
              key="role-select"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex justify-center mb-6">
                <div className="bg-primary p-4 rounded-3xl shadow-xl shadow-primary/20">
                  <Leaf size={48} className="text-white fill-white/10" />
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl font-display font-black tracking-tight text-primary">GıdaKurtar</h1>
                <p className="text-on-surface-variant font-medium">Geleceği kurtaralım, israfı önleyelim.</p>
              </div>

              <div className="space-y-4">
                <RoleCard 
                  icon={User} 
                  title="Müşteri Girişi" 
                  description="Taze ürünleri indirimli keşfet ve kurtar."
                  onClick={() => handleRoleSelect('customer')}
                  color="bg-primary"
                />
                
                <RoleCard 
                  icon={Store} 
                  title="İşletme Girişi" 
                  description="Ürünlerini sisteme gir, israfı kazanca dönüştür."
                  onClick={() => handleRoleSelect('business')}
                  color="bg-secondary"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="auth-form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-surface p-8 rounded-[40px] border border-outline-variant/20 shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setView('role-select')}
                className="absolute top-6 left-6 p-2 bg-background rounded-full text-on-surface-variant hover:text-primary transition-colors"
              >
                <ArrowLeft size={18} />
              </button>

              <div className="flex justify-center mb-6 pt-4">
                <div className={`${mode === 'customer' ? 'bg-primary' : 'bg-secondary'} p-3 rounded-2xl text-white shadow-lg`}>
                  {mode === 'customer' ? <User size={24} /> : <Store size={24} />}
                </div>
              </div>

              <h2 className="text-2xl font-black text-on-surface mb-2">
                {view === 'login' ? (mode === 'customer' ? 'Müşteri Girişi' : 'İşletme Girişi') : (mode === 'customer' ? 'Müşteri Kaydı' : 'İşletme Kaydı')}
              </h2>
              <p className="text-sm text-on-surface-variant mb-8 opacity-70">
                {view === 'login' ? 'E-posta ve şifrenle devam et.' : 'Aramıza katılmak için formu doldur.'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {view === 'register' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-4">Ad Soyad / İşletme Adı</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-background border border-outline-variant/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-4">E-posta</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eposta@adresiniz.com"
                      className="w-full pl-12 pr-4 py-4 bg-background border border-outline-variant/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-4">Şifre</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-12 py-4 bg-background border border-outline-variant/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 ${mode === 'customer' ? 'bg-primary' : 'bg-secondary'} text-white rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50`}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {view === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-outline-variant/10 text-center">
                <p className="text-xs text-on-surface-variant font-bold">
                  {view === 'login' ? 'Henüz hesabın yok mu?' : 'Zaten hesabın var mı?'}
                  <button 
                    onClick={() => setView(view === 'login' ? 'register' : 'login')}
                    className={`ml-2 ${mode === 'customer' ? 'text-primary' : 'text-secondary'} hover:underline`}
                  >
                    {view === 'login' ? 'Hemen Kaydol' : 'Giriş Yap'}
                  </button>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-40">
          © 2026 GıdaKurtar Sosyal Etki Platformu
        </div>
      </motion.div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, description, onClick, color }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full p-6 bg-surface rounded-3xl border border-outline-variant/20 shadow-sm flex items-center gap-5 text-left group hover:shadow-md transition-all"
    >
      <div className={`${color} p-4 rounded-2xl text-white shadow-lg group-hover:rotate-6 transition-transform`}>
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-extrabold text-on-surface">{title}</h3>
        <p className="text-xs font-medium text-on-surface-variant opacity-70">{description}</p>
      </div>
      <ArrowRight className="text-outline group-hover:translate-x-1 transition-transform" size={20} />
    </motion.button>
  );
}
