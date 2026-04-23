import { 
  ShoppingCart, 
  User, 
  PlusCircle, 
  CheckCircle, 
  Gift, 
  ShoppingBasket, 
  MessageCircle, 
  MessageSquare,
  Settings as SettingsIcon, 
  X, 
  MapPin, 
  Phone, 
  CreditCard, 
  Banknote, 
  AlertCircle,
  Star,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { IMAGES } from '../constants';
import { cn } from '../lib/utils';
import { useStore, Product } from '../context/StoreContext';
import AIChat from '../components/AIChat';

export default function LandingPage() {
  const { products, config, reviews, user, login, logout, addReview } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  
  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="min-h-screen bg-surface font-sans">
      {/* TopAppBar */}
      <header className="bg-white fixed top-0 w-full z-50 border-b border-zinc-100 shadow-sm">
        <div className="flex justify-between items-center h-20 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="text-xl font-black tracking-tight text-zinc-900 font-display">Kenedy Gás</div>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#inicio" className="text-primary-vibrant font-bold border-b-2 border-primary-vibrant pb-1 transition-colors">Início</a>
            <a href="#produtos" className="text-zinc-600 font-medium hover:text-primary-vibrant transition-colors">Produtos</a>
            <a href="#avaliacoes" className="text-zinc-600 font-medium hover:text-primary-vibrant transition-colors">Avaliações</a>
            <a href="#sobre" className="text-zinc-600 font-medium hover:text-primary-vibrant transition-colors">Sobre Nós</a>
          </nav>
          <div className="flex items-center gap-2 md:gap-4">
            {user ? (
              <div className="flex items-center gap-2 bg-zinc-50 pl-1.5 pr-1 py-1 rounded-full border border-zinc-100">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-200">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-bold text-zinc-500">
                      {user.name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="text-xs font-bold text-zinc-600 hidden sm:block">{user.name.split(' ')[0]}</span>
                <button onClick={logout} className="p-1.5 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-full transition-all">
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="p-2 hover:bg-zinc-50 rounded-full transition-colors active:scale-90"
              >
                <User size={22} className="text-zinc-700" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="pt-24 pb-20">
        {/* Featured Products / Highlights */}
        <section id="inicio" className="py-12 max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-2 mb-10 text-center md:text-left">
            <span className="text-xs font-bold text-primary uppercase tracking-widest text-center md:text-left block">Nossos Destaques</span>
            <h2 className="text-4xl font-bold">Distribuidora Kenedy Gás</h2>
            <p className="text-zinc-500 max-w-2xl mt-4">Qualidade, rapidez e os melhores preços em gás de cozinha e água mineral. Entrega imediata na sua região.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProducts.map(p => (
              <FeaturedCard 
                key={p.id}
                product={p}
                onBuy={() => setSelectedProduct(p)}
              />
            ))}
          </div>
        </section>

        {/* Promotions Banner */}
        <section className="bg-primary-vibrant py-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="bg-zinc-900 text-primary-vibrant p-4 rounded-full">
                <Gift size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-zinc-900">{config.dailyOffer.title}</h2>
                <div 
                  className="text-zinc-800"
                  dangerouslySetInnerHTML={{ __html: config.dailyOffer.description.replace(/Tupperware|cartela com 10 ovos/g, match => `<span class="font-bold">${match}</span>`) }}
                />
              </div>
            </div>
            <button className="bg-zinc-900 text-white px-8 py-4 rounded-lg font-bold whitespace-nowrap active:scale-95 transition-all">Resgatar Agora</button>
          </div>
        </section>

        {/* Full Catalog */}
        <section id="produtos" className="py-20 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Catálogo Completo</span>
              <h2 className="text-3xl font-bold">Tudo para sua casa</h2>
            </div>
            <div className="flex gap-2 p-1 bg-zinc-100 rounded-full w-fit">
              <button className="px-6 py-2 rounded-full bg-zinc-900 text-white text-sm font-semibold">Todos</button>
              <button className="px-6 py-2 rounded-full text-zinc-500 text-sm font-semibold hover:bg-zinc-200 transition-colors">Gás</button>
              <button className="px-6 py-2 rounded-full text-zinc-500 text-sm font-semibold hover:bg-zinc-200 transition-colors">Água</button>
              <button className="px-6 py-2 rounded-full text-zinc-500 text-sm font-semibold hover:bg-zinc-200 transition-colors">Acessórios</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map(p => (
              <ProductItem 
                key={p.id}
                product={p}
                onBuy={() => setSelectedProduct(p)}
              />
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section id="avaliacoes" className="py-20 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-primary uppercase tracking-widest text-center md:text-left block">Depoimentos</span>
              <h2 className="text-3xl font-bold text-center md:text-left">O que dizem sobre nós</h2>
            </div>
            <button 
              onClick={() => user ? setIsReviewModalOpen(true) : setIsAuthModalOpen(true)}
              className="bg-zinc-900 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-800 active:scale-95 transition-all shadow-lg"
            >
              <MessageSquare size={20} />
              Avaliar Agora
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm flex flex-col gap-4 hover:border-primary-vibrant transition-colors">
                <div className="flex gap-0.5 text-primary-vibrant">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={3} />
                  ))}
                </div>
                <p className="text-zinc-600 italic grow leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4 pt-4 border-t border-zinc-50 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-500 overflow-hidden">
                    {review.userPhoto ? (
                      <img src={review.userPhoto} alt={review.userName} className="w-full h-full object-cover" />
                    ) : (
                      review.userName.charAt(0)
                    )}
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900">{review.userName}</h5>
                    <p className="text-xs text-zinc-400">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre Nós Section */}
        <section id="sobre" className="py-20 bg-zinc-50 rounded-[3rem] mx-6">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl font-bold text-zinc-900">Sobre a Kenedy Gás</h2>
              <div className="space-y-4 text-zinc-600 leading-relaxed">
                <p>
                  A <span className="font-bold text-zinc-900">Kenedy Gás</span> é uma empresa localizada em Barreiras, Bahia, especializada na venda e entrega rápida de gás de cozinha e água mineral. Nosso compromisso é oferecer praticidade, segurança e agilidade para nossos clientes, garantindo que seu pedido chegue com rapidez e confiança diretamente no seu endereço.
                </p>
                <p>
                  Trabalhamos com produtos de qualidade e atendimento eficiente, sempre buscando facilitar o dia a dia dos nossos clientes. Através do nosso site, você pode escolher os produtos, informar seu endereço e finalizar o pedido de forma simples pelo WhatsApp, tornando o processo rápido e prático.
                </p>
                <p>
                  Atendemos toda a região de Barreiras - BA, com entregas ágeis e equipe preparada para oferecer o melhor serviço. Nossa prioridade é a satisfação do cliente, com preços justos, atendimento rápido e confiança em cada entrega.
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex flex-col gap-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <MapPin className="text-primary-vibrant" />
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="text-zinc-400 font-bold text-xs uppercase w-20">Endereço</div>
                  <div className="text-sm">R. Serra Negra, 604 - Vila Rica, Barreiras - BA, 47813-294</div>
                </div>
                <div className="flex gap-4">
                  <div className="text-zinc-400 font-bold text-xs uppercase w-20">CNPJ</div>
                  <div className="text-sm font-mono">65.622.487/0001-90</div>
                </div>
                <div className="flex gap-4">
                  <div className="text-zinc-400 font-bold text-xs uppercase w-20">Telefone</div>
                  <div className="text-sm font-bold text-zinc-900">(77) 99835-4386</div>
                </div>
                <div className="flex gap-4">
                  <div className="text-zinc-400 font-bold text-xs uppercase w-20">WhatsApp</div>
                  <div className="text-sm font-bold text-primary-vibrant">(77) 99835-4386</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-zinc-100 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-8">
          <div className="max-w-2xl bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 mb-4">
            <p className="text-xl font-bold text-zinc-800 italic mb-3">
              "Tudo posso naquele que me fortalece"
            </p>
            <p className="text-primary font-black text-sm uppercase tracking-widest mb-4">Filipenses 4:13</p>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Este versículo transmite esperança e a promessa de força divina para enfrentar qualquer situação. 
              No contexto original, o apóstolo Paulo afirma ter aprendido a viver contente tanto na fartura quanto na necessidade, 
              dependendo de Cristo para ter forças em todas as circunstâncias.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-3xl font-black text-zinc-900 font-display">Kenedy Gás</span>
            <p className="text-zinc-500 font-medium">© 2026 Kenedy Gás - Todos os direitos reservados</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl pt-8 border-t border-zinc-50">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center gap-2 text-zinc-900 font-bold">
                <MapPin size={18} className="text-primary-vibrant" />
                Endereço
              </div>
              <p className="text-sm text-zinc-500">R. Serra Negra, 604 - Vila Rica, Barreiras - BA, 47813-294</p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center gap-2 text-zinc-900 font-bold">
                <Phone size={18} className="text-primary-vibrant" />
                Contato
              </div>
              <p className="text-sm text-zinc-500">Telefone / WhatsApp: (77) 99835-4386</p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center gap-2 text-zinc-900 font-bold">
                <SettingsIcon size={18} className="text-primary-vibrant" />
                Documentação
              </div>
              <p className="text-sm text-zinc-500 font-mono">CNPJ: 65.622.487/0001-90</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 bg-zinc-50 px-4 py-2 rounded-full text-sm font-semibold text-zinc-700">
              <span>🚚</span> Entrega rápida em Barreiras - BA
            </div>
            <div className="flex items-center gap-2 bg-zinc-50 px-4 py-2 rounded-full text-sm font-semibold text-zinc-700">
              <span>🛢️</span> Gás de Cozinha • Água Mineral
            </div>
          </div>

          <p className="text-zinc-400 text-xs mt-8 px-6 py-2 border border-zinc-100 rounded-full italic">
            Desenvolvido para pedidos rápidos via WhatsApp.
          </p>
          <Link to="/admin" className="mt-4 text-[10px] text-zinc-300 hover:text-zinc-500 transition-colors uppercase tracking-widest font-black">
            Painel de Controle
          </Link>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {selectedProduct && (
          <CheckoutModal 
            product={selectedProduct} 
            whatsapp={config.whatsapp}
            onClose={() => setSelectedProduct(null)} 
          />
        )}
        {isAuthModalOpen && (
          <AuthModal 
            onClose={() => setIsAuthModalOpen(false)} 
            onLogin={async () => {
              await login();
              setIsAuthModalOpen(false);
            }} 
          />
        )}
        {isReviewModalOpen && user && (
          <ReviewModal 
            user={user}
            onClose={() => setIsReviewModalOpen(false)} 
            onSave={async (rating, comment) => {
              await addReview({ 
                userId: user.id, 
                userName: user.name, 
                userPhoto: user.photoURL,
                rating, 
                comment 
              });
              setIsReviewModalOpen(false);
            }} 
          />
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-24 right-8 flex flex-col gap-4 z-40">
        <a 
          href={`https://wa.me/${config.whatsapp}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center border-4 border-white"
        >
          <MessageCircle size={32} />
        </a>
      </div>

      <AIChat />
    </div>
  );
}

// Subcomponents

function FeaturedCard({ product, onBuy }: { 
  product: Product;
  onBuy: () => void;
  key?: any;
}) {
  const { image, title, description, price, oldPrice, badge } = product;
  return (
    <div 
      onClick={onBuy}
      className="bg-white border border-zinc-200 p-6 flex flex-col md:flex-row gap-6 items-center rounded-2xl group hover:border-primary-vibrant transition-all shadow-sm hover:shadow-xl cursor-pointer"
    >
      <div className="w-full md:w-1/3 aspect-square bg-zinc-50 rounded-xl p-4 flex items-center justify-center overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="w-full md:w-2/3 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-zinc-900">{title}</h3>
            <p className="text-zinc-500 text-sm mt-1">{description}</p>
          </div>
          {badge && (
            <span className="bg-primary-vibrant text-zinc-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
              {badge}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            {oldPrice && <span className="text-xs text-zinc-400 line-through">R$ {oldPrice}</span>}
            <span className="text-3xl font-black text-zinc-900">R$ {price}</span>
          </div>
          <button className="bg-zinc-900 text-white p-3 rounded-xl hover:bg-primary-vibrant hover:text-zinc-900 transition-colors active:scale-90 shadow-lg">
            <PlusCircle size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductItem({ product, onBuy }: { 
  product: Product;
  onBuy: () => void;
  key?: any;
}) {
  const { image, category, title, price } = product;
  return (
    <div 
      onClick={onBuy}
      className="bg-white border border-zinc-100 p-4 rounded-3xl hover:shadow-2xl transition-all group cursor-pointer flex flex-col"
    >
      <div className="aspect-square bg-zinc-50 rounded-2xl mb-4 p-6 overflow-hidden flex items-center justify-center">
        <img src={image} alt={title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
      </div>
      <p className="text-[10px] text-primary-vibrant font-black uppercase tracking-widest mb-1">{category}</p>
      <h3 className="font-bold text-lg mb-4 text-zinc-800 line-clamp-1">{title}</h3>
      <div className="mt-auto flex justify-between items-center">
        <span className="font-bold text-xl text-zinc-900 tracking-tight">R$ {price}</span>
        <button className="bg-zinc-900 text-white p-2.5 rounded-xl transition-all active:scale-90 hover:bg-primary-vibrant hover:text-zinc-900 shadow-md">
          <ShoppingBasket size={18} />
        </button>
      </div>
    </div>
  );
}

function CheckoutModal({ product, whatsapp, onClose }: { product: Product, whatsapp: string, onClose: () => void }) {
  const { config } = useStore();
  const [address, setAddress] = useState('');
  const [number, setNumber] = useState('');
  const [bairro, setBairro] = useState('');
  const [reference, setReference] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'entrega' | 'retirada'>('entrega');
  const [paymentMethod, setPaymentMethod] = useState<'dinheiro' | 'pix' | 'cartao'>('pix');
  const [selectedGift, setSelectedGift] = useState<'ovos' | 'tupperware' | 'nenhum'>('ovos');
  const [needsChange, setNeedsChange] = useState<boolean>(false);
  const [changeFor, setChangeFor] = useState('');

  const priceNum = parseFloat(product.price.replace(',', '.'));
  const deliveryFeeNum = deliveryType === 'entrega' ? parseFloat(config.deliveryFee) : 0;
  const priceWithDelivery = priceNum + deliveryFeeNum;
  const surcharge = paymentMethod === 'cartao' ? priceWithDelivery * 0.05 : 0;
  const finalPrice = (priceWithDelivery + surcharge).toFixed(2).replace('.', ',');

  const isGas13kg = product.title.toLowerCase().includes('13kg');

  const handleFinalize = () => {
    if (deliveryType === 'entrega' && (!address || !number || !bairro || !phone)) {
      alert('Por favor, preencha o endereço, número, bairro e telefone.');
      return;
    }
    
    if (deliveryType === 'retirada' && !phone) {
      alert('Por favor, informe seu telefone para contato.');
      return;
    }

    const giftText = selectedGift === 'ovos' ? 'Cartela com 10 ovos' : 
                     selectedGift === 'tupperware' ? 'Vasilha Tupperware' : 'Sem brinde';
    
    let changeInfo = '';
    if (paymentMethod === 'dinheiro') {
      changeInfo = needsChange ? `%0A*Troco para:* R$ ${changeFor}` : '%0A*Troco:* Não precisa';
    }

    const cleanWhatsapp = whatsapp.replace(/\D/g, '');
    const message = `*Novo Pedido - Kenedy Gás*%0A%0A` +
      `*Produto:* ${product.title}%0A` +
      `*Tipo:* ${deliveryType === 'entrega' ? 'Entrega' : 'Retirada no Local'}%0A` +
      `*Preço:* R$ ${finalPrice}%0A` +
      (deliveryType === 'entrega' ? `*Taxa de Entrega:* R$ ${config.deliveryFee}%0A` : '') +
      (isGas13kg ? `*Brinde Escolhido:* ${giftText}%0A` : '') +
      `%0A*${deliveryType === 'entrega' ? 'DADOS DE ENTREGA' : 'DADOS DO CLIENTE'}*%0A` +
      (deliveryType === 'entrega' ? `*Endereço:* ${address}, ${number}%0A` : '') +
      (deliveryType === 'entrega' ? `*Bairro:* ${bairro}%0A` : '') +
      (deliveryType === 'entrega' ? `*Ponto de Ref:* ${reference || 'N/A'}%0A` : '') +
      `*Telefone:* ${phone}%0A%0A` +
      `*Pagamento:* ${paymentMethod.toUpperCase()}${paymentMethod === 'cartao' ? ' (+5% taxa)' : ''}${changeInfo}`;

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#000000', '#FFFFFF']
    });

    window.open(`https://wa.me/${cleanWhatsapp}?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        <button onClick={onClose} className="absolute right-4 top-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-zinc-100 transition-colors">
          <X size={20} />
        </button>

        <div className="w-full md:w-2/5 bg-zinc-50 p-8 flex flex-col items-center justify-center gap-4 border-r border-zinc-100">
          <div className="w-40 h-40 bg-white rounded-3xl p-4 shadow-sm border border-zinc-100 flex items-center justify-center">
            <img src={product.image} alt={product.title} className="w-full h-full object-contain" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-zinc-900">{product.title}</h3>
            <p className="text-zinc-500 text-sm mt-1 leading-tight">{product.description}</p>
            <div className="mt-4 inline-block bg-primary-vibrant/20 text-zinc-900 px-6 py-2 rounded-full font-black text-xl">
              R$ {finalPrice}
            </div>
          </div>
        </div>

        <div className="w-full md:w-3/5 p-8 overflow-y-auto">
          <h2 className="text-2xl font-black text-zinc-900 mb-6">Finalizar Pedido</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2 px-1">Selecione como quer receber</label>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setDeliveryType('entrega')}
                  className={cn(
                    "flex flex-col items-center gap-1 py-3 rounded-xl border-2 transition-all",
                    deliveryType === 'entrega' ? "bg-primary-vibrant/10 border-primary-vibrant text-zinc-900" : "bg-white border-zinc-100 text-zinc-400"
                  )}
                >
                  <MapPin size={18} />
                  <span className="text-[10px] font-black uppercase">Entrega</span>
                </button>
                <button 
                  onClick={() => setDeliveryType('retirada')}
                  className={cn(
                    "flex flex-col items-center gap-1 py-3 rounded-xl border-2 transition-all",
                    deliveryType === 'retirada' ? "bg-primary-vibrant/10 border-primary-vibrant text-zinc-900" : "bg-white border-zinc-100 text-zinc-400"
                  )}
                >
                  <ShoppingCart size={18} />
                  <span className="text-[10px] font-black uppercase">Retirar</span>
                </button>
              </div>
            </div>

            {deliveryType === 'entrega' ? (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-4 gap-3">
                  <div className="col-span-3">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Endereço / Rua</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-zinc-400" size={18} />
                      <input 
                        type="text" 
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Nome da sua rua"
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Nº</label>
                    <input 
                      type="text" 
                      value={number}
                      onChange={(e) => setNumber(e.target.value)}
                      placeholder="123"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Bairro</label>
                    <input 
                      type="text" 
                      value={bairro}
                      onChange={(e) => setBairro(e.target.value)}
                      placeholder="Seu bairro"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Ponto de Referência</label>
                    <input 
                      type="text" 
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="Próximo a..."
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                    />
                  </div>
                </div>
              </motion.div>
            ) : null}

            <div>
              <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Seu Telefone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-zinc-400" size={18} />
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(00) 00000-0000"
                  className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                />
              </div>
            </div>

            {isGas13kg && (
              <div className="bg-primary-vibrant/5 p-4 rounded-2xl border border-primary-vibrant/20">
                <label className="block text-[10px] font-black text-zinc-900 uppercase tracking-wider mb-3 px-1">🎁 Escolha seu Brinde</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setSelectedGift('ovos')}
                    className={cn(
                      "flex flex-col items-center px-2 py-3 rounded-xl border-2 transition-all",
                      selectedGift === 'ovos' ? "bg-white border-primary-vibrant text-zinc-900 shadow-sm" : "bg-transparent border-zinc-100 text-zinc-400"
                    )}
                  >
                    <div className="text-xl">🥚</div>
                    <span className="text-[10px] font-bold mt-1 text-center leading-tight">10 Ovos</span>
                  </button>
                  <button 
                    onClick={() => setSelectedGift('tupperware')}
                    className={cn(
                      "flex flex-col items-center px-2 py-3 rounded-xl border-2 transition-all",
                      selectedGift === 'tupperware' ? "bg-white border-primary-vibrant text-zinc-900 shadow-sm" : "bg-transparent border-zinc-100 text-zinc-400"
                    )}
                  >
                    <div className="text-xl">🥣</div>
                    <span className="text-[10px] font-bold mt-1 text-center leading-tight">Tupperware</span>
                  </button>
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Forma de Pagamento</label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <PaymentBtn 
                  active={paymentMethod === 'pix'} 
                  onClick={() => setPaymentMethod('pix')} 
                  icon={<div className="font-bold text-[10px]">PIX</div>} 
                  label="Pix" 
                />
                <PaymentBtn 
                  active={paymentMethod === 'dinheiro'} 
                  onClick={() => setPaymentMethod('dinheiro')} 
                  icon={<Banknote size={16} />} 
                  label="Dinheiro" 
                />
                <PaymentBtn 
                  active={paymentMethod === 'cartao'} 
                  onClick={() => setPaymentMethod('cartao')} 
                  icon={<CreditCard size={16} />} 
                  label="Cartão" 
                />
              </div>
              
              {paymentMethod === 'cartao' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 flex items-center gap-2 p-3 bg-amber-50 text-amber-700 rounded-lg text-[11px] font-bold border border-amber-100"
                >
                  <AlertCircle size={14} />
                  Aviso: Pagamentos no cartão possuem acréscimo de 5%.
                </motion.div>
              )}

              {paymentMethod === 'dinheiro' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 space-y-3"
                >
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider px-1">Precisa de troco?</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setNeedsChange(false)}
                      className={cn(
                        "py-2 rounded-xl border-2 font-bold text-xs transition-all",
                        needsChange === false ? "bg-primary-vibrant/10 border-primary-vibrant text-zinc-900" : "bg-zinc-50 border-zinc-100 text-zinc-400"
                      )}
                    >
                      Não preciso
                    </button>
                    <button 
                      onClick={() => setNeedsChange(true)}
                      className={cn(
                        "py-2 rounded-xl border-2 font-bold text-xs transition-all",
                        needsChange === true ? "bg-primary-vibrant/10 border-primary-vibrant text-zinc-900" : "bg-zinc-50 border-zinc-100 text-zinc-400"
                      )}
                    >
                      Sim, preciso
                    </button>
                  </div>
                  
                  {needsChange && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1 px-1">Troco para quanto?</label>
                      <input 
                        type="text" 
                        value={changeFor}
                        onChange={(e) => setChangeFor(e.target.value)}
                        placeholder="Ex: 100,00"
                        className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:ring-2 focus:ring-primary-vibrant outline-none transition-all"
                      />
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            <button 
              onClick={handleFinalize}
              className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-lg mt-6"
            >
              <MessageCircle size={20} />
              Finalizar no WhatsApp
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function PaymentBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 py-3 rounded-xl border-2 transition-all active:scale-95 relative",
        active ? "bg-primary-vibrant/10 border-primary-vibrant text-zinc-900" : "bg-white border-zinc-100 text-zinc-400 hover:bg-zinc-50"
      )}
    >
      {icon}
      <span className="text-[10px] font-black uppercase tracking-wider">{label}</span>
      {active && <CheckCircle size={12} className="absolute top-1 right-1 text-primary-vibrant" />}
    </button>
  );
}

function AuthModal({ onClose, onLogin }: { onClose: () => void; onLogin: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl p-8 overflow-hidden"
      >
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-zinc-100 rounded-full transition-colors">
          <X size={20} className="text-zinc-400" />
        </button>
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-primary-vibrant/20 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <User size={36} className="text-primary-vibrant" />
          </div>
          <h2 className="text-2xl font-black text-zinc-900 font-display">Olá! 👋</h2>
          <p className="text-zinc-500 text-sm mt-1">Conecte-se para fazer avaliações e ver suas fotos.</p>
        </div>

        <button 
          onClick={onLogin}
          className="w-full bg-white border-2 border-zinc-100 text-zinc-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-50 active:scale-[0.98] transition-all shadow-sm mb-4"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
          Entrar com Google
        </button>
        
        <p className="text-[10px] text-zinc-400 text-center font-medium leading-relaxed">
          Ao entrar, você concorda com nossos termos de uso e política de privacidade.
        </p>
      </motion.div>
    </div>
  );
}

function ReviewModal({ user, onClose, onSave }: { user: any; onClose: () => void; onSave: (rating: number, comment: string) => void }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl p-8 overflow-hidden"
      >
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-zinc-100 rounded-full transition-colors">
          <X size={20} className="text-zinc-400" />
        </button>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-zinc-900 font-display">Avaliar Kenedy Gás</h2>
          <p className="text-zinc-500 text-sm mt-1">Olá {user.name.split(' ')[0]}, o que achou de nós?</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button 
              key={star} 
              onClick={() => setRating(star)}
              className="transition-all active:scale-90"
            >
              <Star 
                size={36} 
                className={cn(rating >= star ? "text-primary-vibrant" : "text-zinc-200")} 
                fill={rating >= star ? "currentColor" : "none"} 
                strokeWidth={3}
              />
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-2 px-1">Seu Comentário</label>
          <textarea 
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl font-medium focus:ring-2 focus:ring-primary-vibrant outline-none transition-all resize-none placeholder:text-zinc-300" 
            placeholder="Ex: Entrega super rápida e entregador muito educado!"
          />
          <button 
            onClick={() => onSave(rating, comment)}
            className="w-full bg-zinc-900 text-white py-5 rounded-2xl font-black hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-xl mt-4"
          >
            Publicar Avaliação
          </button>
        </div>
      </motion.div>
    </div>
  );
}
