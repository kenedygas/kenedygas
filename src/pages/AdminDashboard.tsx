import React, { useState } from 'react';
import { 
  LayoutDashboard as LucideDashboard, 
  Package, 
  Truck, 
  Users, 
  BarChart3, 
  Settings as LucideSettings, 
  PlusCircle, 
  HelpCircle, 
  LogOut, 
  ArrowUpToLine, 
  Plus, 
  Pencil, 
  Trash2, 
  MessageSquare,
  BadgeCheck,
  Search,
  Star,
  Image as LucideImage,
  X,
  Plus as PlusIcon,
  Save,
  Lock,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants';
import { cn } from '../lib/utils';
import { useStore, Product } from '../context/StoreContext';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { products, reviews, config, updateConfig, addProduct, updateProduct, deleteProduct, deleteReview } = useStore();
  
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return sessionStorage.getItem('admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [activeTab, setActiveTab] = useState<'estoque' | 'avaliacoes' | 'configuracoes'>('estoque');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form State for Settings
  const [settings, setSettings] = useState({
    whatsapp: config.whatsapp,
    deliveryFee: config.deliveryFee,
    offerTitle: config.dailyOffer.title,
    offerDesc: config.dailyOffer.description
  });

  const handleSaveSettings = () => {
    updateConfig({
      whatsapp: settings.whatsapp,
      deliveryFee: settings.deliveryFee,
      logoUrl: config.logoUrl, // Keep internal, not updated via UI anymore
      dailyOffer: { title: settings.offerTitle, description: settings.offerDesc }
    });
    triggerSuccess();
  };

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'lazaro2020') {
      setIsAuthorized(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
    } else {
      setError('Senha incorreta!');
    }
  };

  const handleLogoutAdmin = () => {
    setIsAuthorized(false);
    sessionStorage.removeItem('admin_auth');
    navigate('/');
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
            
            <div className="flex flex-col items-center mb-10">
              <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center mb-6 border border-zinc-100 group-hover:scale-110 transition-transform duration-500">
                <Lock className="text-primary" size={32} />
              </div>
              <h1 className="text-3xl font-black text-zinc-900 tracking-tight">Área Restrita</h1>
              <p className="text-zinc-500 text-sm font-medium mt-2">Identifique-se para continuar</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Senha de Acesso</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-16 bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-6 font-bold text-zinc-900 focus:outline-none focus:border-primary transition-all placeholder:text-zinc-300"
                    autoFocus
                  />
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-red-500 text-xs font-bold mt-2 ml-1"
                    >
                      {error}
                    </motion.p>
                  )}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full h-16 bg-zinc-900 hover:bg-zinc-800 text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-[0.98] shadow-lg shadow-zinc-200 flex items-center justify-center gap-3 group"
              >
                Acessar Painel
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <Link 
              to="/" 
              className="mt-8 flex items-center justify-center text-zinc-400 hover:text-zinc-600 text-sm font-bold transition-colors"
            >
              Voltar para a página inicial
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-zinc-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 fixed left-0 top-0 h-full border-r border-zinc-200 bg-white flex flex-col p-4 gap-2 z-50">
        <div className="mb-8 px-2 flex flex-col items-center">
          <Link to="/" className="flex flex-col items-center">
            <h1 className="text-xl font-bold text-zinc-900 font-display">Admin Panel</h1>
          </Link>
          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1 text-center">Gestão de Entregas</p>
        </div>
        
        <nav className="flex-1 flex flex-col gap-1">
          <SidebarItem 
            icon={<LucideDashboard size={20} />} 
            label="Dashboard" 
            active={false} 
            onClick={() => {}} 
          />
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Estoque" 
            active={activeTab === 'estoque'} 
            onClick={() => setActiveTab('estoque')}
          />
          <SidebarItem 
            icon={<Star size={20} />} 
            label="Avaliações" 
            active={activeTab === 'avaliacoes'} 
            onClick={() => setActiveTab('avaliacoes')}
          />
          <SidebarItem 
            icon={<LucideSettings size={20} />} 
            label="Configurações" 
            active={activeTab === 'configuracoes'}
            onClick={() => setActiveTab('configuracoes')}
          />
        </nav>

        <button 
          onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
          className="mt-4 w-full bg-primary-vibrant text-zinc-900 py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
        >
          <PlusCircle size={20} />
          Novo Produto
        </button>

        <div className="mt-auto border-t border-zinc-100 pt-4 flex flex-col gap-1">
          <SidebarItem icon={<HelpCircle size={20} />} label="Suporte" />
          <SidebarItem icon={<LogOut size={20} />} label="Sair" variant="error" onClick={handleLogoutAdmin} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8 w-full">
        {activeTab === 'estoque' && (
          <>
            <header className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-bold text-zinc-900 font-display">Gerenciar Loja</h2>
                <p className="text-zinc-500 mt-2">Personalize produtos, preços e ofertas do dia de forma fácil.</p>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 border border-zinc-900 text-zinc-900 font-bold hover:bg-zinc-100 transition-colors rounded-lg flex items-center gap-2 active:scale-95">
                  <ArrowUpToLine size={20} />
                  Importar
                </button>
              </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
              {/* Product List Table */}
              <div className="col-span-12 lg:col-span-12 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                  <h3 className="text-xl font-bold">Lista de Produtos</h3>
                  <div className="flex gap-1 bg-zinc-100 p-1 rounded-lg">
                    <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-[10px] font-black uppercase">Todos</button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-zinc-50/50 text-zinc-400 text-[10px] font-black uppercase tracking-[0.1em] border-b border-zinc-100">
                        <th className="px-6 py-4">Produto</th>
                        <th className="px-6 py-4">Categoria</th>
                        <th className="px-6 py-4">Preço</th>
                        <th className="px-6 py-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                      {products.map(p => (
                        <ProductRow 
                          key={p.id}
                          product={p}
                          onEdit={() => { setEditingProduct(p); setIsModalOpen(true); }}
                          onDelete={() => deleteProduct(p.id)}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'avaliacoes' && (
          <div className="max-w-4xl">
            <h2 className="text-4xl font-bold text-zinc-900 font-display mb-8">Avaliações dos Clientes</h2>
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-500 overflow-hidden">
                        {review.userPhoto ? (
                          <img src={review.userPhoto} alt={review.userName} className="w-full h-full object-cover" />
                        ) : (
                          review.userName.charAt(0)
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg">{review.userName}</span>
                          <div className="flex gap-0.5 text-primary-vibrant">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-zinc-400">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </div>
                    <p className="text-zinc-600 mb-2 italic">"{review.comment}"</p>
                  </div>
                  <button 
                    onClick={() => { if(confirm('Remover esta avaliação?')) deleteReview(review.id); }}
                    className="p-3 text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-xl"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="text-center py-20 bg-white border border-dashed border-zinc-200 rounded-2xl">
                  <p className="text-zinc-400">Nenhuma avaliação recebida até agora.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'configuracoes' && (
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-zinc-900 font-display mb-8">Configurações</h2>
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2 px-1">WhatsApp de Vendas</label>
                <input 
                  type="text" 
                  value={settings.whatsapp}
                  onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2 px-1">Título da Oferta</label>
                <input 
                  type="text" 
                  value={settings.offerTitle}
                  onChange={(e) => setSettings({ ...settings, offerTitle: e.target.value })}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2 px-1">Descrição da Oferta</label>
                <textarea 
                  value={settings.offerDesc}
                  onChange={(e) => setSettings({ ...settings, offerDesc: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all resize-none" 
                />
              </div>
              <button 
                onClick={handleSaveSettings}
                className="w-full py-4 bg-zinc-900 text-white font-bold rounded-xl hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Save size={20} />
                Salvar Configurações
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-zinc-100 flex justify-between items-center bg-white">
                <h2 className="text-2xl font-bold font-display">{editingProduct ? 'Editar Produto' : 'Novo Produto'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                  <X size={24} className="text-zinc-400" />
                </button>
              </div>
              <ProductForm 
                product={editingProduct} 
                onSave={(data) => {
                  if (editingProduct) {
                    updateProduct(editingProduct.id, data);
                  } else {
                    addProduct({ ...data, id: `ID-${Math.random().toString(36).substr(2, 9).toUpperCase()}` });
                  }
                  setIsModalOpen(false);
                  triggerSuccess();
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <motion.div 
        animate={{ y: showSuccess ? 0 : 100, opacity: showSuccess ? 1 : 0 }}
        className="fixed bottom-8 right-8 bg-zinc-900 text-white px-8 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-[110] pointer-events-none"
      >
        <BadgeCheck size={24} className="text-primary-vibrant" />
        <span className="font-bold">Alterações salvas com sucesso!</span>
      </motion.div>
    </div>
  );
}

function SidebarItem({ icon, label, active, variant, onClick }: { icon: React.ReactNode; label: string; active?: boolean; variant?: 'error' | 'default'; onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm cursor-pointer",
        active ? "bg-primary-vibrant/10 text-primary" : "text-zinc-500 hover:bg-zinc-100 hover:translate-x-1",
        variant === 'error' && "text-red-500 hover:bg-red-50 hover:text-red-600"
      )}
    >
      {icon}
      <span>{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
    </div>
  );
}

function ProductRow({ product, onEdit, onDelete }: { 
  product: Product; 
  onEdit: () => void;
  onDelete: () => void;
  key?: string;
}) {
  return (
    <tr className="hover:bg-zinc-50 transition-colors group">
      <td className="px-6 py-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-zinc-100 border border-zinc-100 overflow-hidden flex-shrink-0">
          <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.title} />
        </div>
        <div>
          <p className="font-bold text-zinc-900">{product.title}</p>
          <p className="text-[10px] text-zinc-400 font-bold tracking-wider mt-1 uppercase leading-none">ID: {product.id}</p>
        </div>
      </td>
      <td className="px-6 py-5">
        <span className="px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full text-[10px] font-black uppercase text-zinc-600">
          {product.category}
        </span>
      </td>
      <td className="px-6 py-5">
        <span className="font-bold text-lg text-primary tracking-tight">R$ {product.price}</span>
      </td>
      <td className="px-6 py-5 text-right">
        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={onEdit} className="p-2.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 rounded-xl transition-all active:scale-90">
            <Pencil size={18} />
          </button>
          <button onClick={onDelete} className="p-2.5 text-zinc-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all active:scale-90">
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}

function ProductForm({ product, onSave }: { product: Product | null; onSave: (data: Product) => void }) {
  const [data, setData] = useState<Partial<Product>>(product || {
    title: '',
    description: '',
    price: '',
    oldPrice: '',
    category: 'Gás',
    image: IMAGES.GAS_13KG,
    badge: '',
    isFeatured: false
  });

  return (
    <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Nome do Produto</label>
          <input 
            type="text" 
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div className="col-span-2">
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Descrição Curta</label>
          <input 
            type="text" 
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div className="col-span-2">
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">URL da Imagem</label>
          <input 
            type="text" 
            value={data.image}
            onChange={(e) => setData({ ...data, image: e.target.value })}
            placeholder="https://exemplo.com/imagem.png"
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Preço (R$)</label>
          <input 
            type="text" 
            value={data.price}
            onChange={(e) => setData({ ...data, price: e.target.value })}
            placeholder="00,00"
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Preço Antigo (Opcional)</label>
          <input 
            type="text" 
            value={data.oldPrice}
            onChange={(e) => setData({ ...data, oldPrice: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Categoria</label>
          <select 
            value={data.category}
            onChange={(e) => setData({ ...data, category: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all appearance-none"
          >
            <option value="Gás">Gás</option>
            <option value="Água">Água</option>
            <option value="Acessórios">Acessórios</option>
            <option value="Cilindros">Cilindros</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2">Selo (Ex: Popular)</label>
          <input 
            type="text" 
            value={data.badge}
            onChange={(e) => setData({ ...data, badge: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all" 
          />
        </div>
        <div className="col-span-2 flex items-center gap-3 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
          <input 
            type="checkbox" 
            id="isFeatured"
            checked={data.isFeatured}
            onChange={(e) => setData({ ...data, isFeatured: e.target.checked })}
            className="w-5 h-5 rounded-md border-zinc-300 text-primary-vibrant focus:ring-primary-vibrant"
          />
          <label htmlFor="isFeatured" className="text-sm font-bold text-zinc-600">Mostrar em Destaque na Home</label>
        </div>
      </div>
      <button 
        onClick={() => onSave(data as Product)}
        className="w-full py-4 bg-zinc-900 text-white font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all"
      >
        Salvar Produto
      </button>
    </div>
  );
}
