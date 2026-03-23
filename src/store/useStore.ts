import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, Sale, User } from '../lib/types';
import { mockProducts, mockSales } from '../lib/mock-data';

interface StoreState {
  products: Product[];
  sales: Sale[];
  user: User;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  addSale: (sale: Omit<Sale, 'id' | 'date'>) => void;
  login: (email: string) => void;
  signup: (userData: Omit<User, 'isAuthenticated'>) => void;
  logout: () => void;
  resetStore: () => void;
}

const initialUser: User = {
  isAuthenticated: false,
  name: '',
  lanchoneteName: '',
  email: '',
};

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      products: mockProducts,
      sales: mockSales,
      user: initialUser,

      addProduct: (product) =>
        set((state) => ({
          products: [
            ...state.products,
            { ...product, id: Math.random().toString(36).substring(7) },
          ],
        })),

      updateProduct: (id, updatedProduct) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...updatedProduct, id } : p
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      addSale: (sale) =>
        set((state) => {
          const newSale: Sale = {
            ...sale,
            id: Math.random().toString(36).substring(7),
            date: new Date().toISOString(),
          };

          const updatedProducts = state.products.map((p) => {
            if (p.id === sale.productId) {
              return { ...p, quantity: p.quantity - sale.quantity };
            }
            return p;
          });

          return {
            sales: [...state.sales, newSale],
            products: updatedProducts,
          };
        }),

      login: (email) => 
        set((state) => ({
          user: { 
            ...state.user, 
            email, 
            isAuthenticated: true,
            // Fallbacks for mock login
            name: state.user.name || 'Admin',
            lanchoneteName: state.user.lanchoneteName || 'Minha Lanchonete'
          }
        })),

      signup: (userData) => 
        set(() => ({
          user: { ...userData, isAuthenticated: true },
          // Reset data for new signup to start fresh
          products: [],
          sales: [],
        })),

      logout: () => 
        set(() => ({
          user: initialUser
        })),

      resetStore: () =>
        set(() => ({
          products: mockProducts,
          sales: mockSales,
          user: initialUser,
        })),
    }),
    {
      name: 'lanchonete-storage',
    }
  )
);
