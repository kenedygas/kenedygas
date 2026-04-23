import React, { createContext, useContext, useState, useEffect } from 'react';
import { IMAGES } from '../constants';
import { db, auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged } from '../lib/firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  query, 
  orderBy, 
  doc, 
  deleteDoc, 
  updateDoc,
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  oldPrice?: string;
  category: string;
  image: string;
  badge?: string;
  isFeatured?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
}

interface AppConfig {
  logoUrl: string;
  whatsapp: string;
  deliveryFee: string;
  dailyOffer: {
    title: string;
    description: string;
  };
}

interface StoreContextType {
  products: Product[];
  reviews: Review[];
  config: AppConfig;
  user: UserProfile | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  updateConfig: (newConfig: Partial<AppConfig>) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'KG-0012',
    title: 'Gás LP 13kg',
    description: 'R$ 140,00 para retirar / R$ 145,00 para entregar',
    price: '140,00',
    oldPrice: '155,00',
    category: 'Gás',
    image: IMAGES.GAS_13KG,
    badge: 'Mais Vendido',
    isFeatured: true
  },
  {
    id: 'AM-0020',
    title: 'Água Mineral 20L',
    description: 'Pureza e saúde para sua família',
    price: '18,00',
    oldPrice: '20,00',
    category: 'Água',
    image: IMAGES.WATER_20L,
    badge: 'Essencial',
    isFeatured: true
  },
  {
    id: 'AC-0001',
    title: 'Regulador de Pressão',
    description: 'Válvula de segurança para botijão',
    price: '45,00',
    category: 'Acessórios',
    image: IMAGES.REGULATOR,
    isFeatured: false
  },
  {
    id: 'CY-0013',
    title: 'Botijão Vazio P13',
    description: 'Cilindro para reposição',
    price: '180,00',
    category: 'Cilindros',
    image: IMAGES.EMPTY_CYLINDER,
    isFeatured: false
  }
];

const INITIAL_CONFIG: AppConfig = {
  logoUrl: IMAGES.LOGO,
  whatsapp: '5577998354386',
  deliveryFee: '5.00',
  dailyOffer: {
    title: 'Oferta do Dia',
    description: 'Escolha seu brinde: uma cartela com 10 ovos ou uma vasilha Tupperware!'
  }
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('kenedy_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (e) {
      console.error("Failed to parse products from localStorage", e);
      return INITIAL_PRODUCTS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>([]);

  const [config, setConfig] = useState<AppConfig>(() => {
    try {
      const saved = localStorage.getItem('kenedy_config');
      return saved ? JSON.parse(saved) : INITIAL_CONFIG;
    } catch (e) {
      console.error("Failed to parse config from localStorage", e);
      return INITIAL_CONFIG;
    }
  });

  const [user, setUser] = useState<UserProfile | null>(null);

  // Sync Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Usuário',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || undefined
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync Reviews from Firebase
  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fbReviews = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          userId: data.userId,
          userName: data.userName,
          userPhoto: data.userPhoto,
          rating: data.rating,
          comment: data.comment,
          date: (data.createdAt as Timestamp)?.toDate().toISOString() || new Date().toISOString()
        } as Review;
      });
      setReviews(fbReviews);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('kenedy_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kenedy_config', JSON.stringify(config));
  }, [config]);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const updateConfig = (newConfig: Partial<AppConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addReview = async (review: Omit<Review, 'id' | 'date'>) => {
    try {
      await addDoc(collection(db, 'reviews'), {
        userId: review.userId,
        userName: review.userName,
        userPhoto: review.userPhoto || null,
        rating: review.rating,
        comment: review.comment,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Failed to add review:", error);
    }
  };

  const deleteReview = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (error) {
      console.error("Failed to delete review:", error);
    }
  };

  return (
    <StoreContext.Provider value={{ products, reviews, config, user, login, logout, updateConfig, addProduct, updateProduct, deleteProduct, addReview, deleteReview }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
