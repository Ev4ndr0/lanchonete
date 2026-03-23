export type Category = 'Bebidas' | 'Lanches' | 'Doces';

export interface Product {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  date: string; // ISO string
}

export interface User {
  isAuthenticated: boolean;
  name: string;
  lanchoneteName: string;
  email: string;
}
