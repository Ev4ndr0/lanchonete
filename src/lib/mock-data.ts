import { Product, Sale } from './types';
import { subDays, subHours } from 'date-fns';

export const mockProducts: Product[] = [
  { id: '1', name: 'Coxinha', category: 'Lanches', quantity: 50, price: 6.0 },
  { id: '2', name: 'Esfiha de Carne', category: 'Lanches', quantity: 40, price: 5.5 },
  { id: '3', name: 'Pão de Queijo', category: 'Lanches', quantity: 30, price: 4.0 },
  { id: '4', name: 'Refrigerante Cola Lata', category: 'Bebidas', quantity: 100, price: 5.0 },
  { id: '5', name: 'Suco de Laranja Natural', category: 'Bebidas', quantity: 20, price: 7.0 },
  { id: '6', name: 'Água Mineral sem Gás', category: 'Bebidas', quantity: 80, price: 3.0 },
  { id: '7', name: 'Bolo de Chocolate (Fatia)', category: 'Doces', quantity: 15, price: 8.0 },
  { id: '8', name: 'Pudim', category: 'Doces', quantity: 10, price: 7.5 },
  { id: '9', name: 'Brigadeiro', category: 'Doces', quantity: 60, price: 2.5 },
  { id: '10', name: 'Torta de Frango', category: 'Lanches', quantity: 4, price: 9.0 }, // Estoque baixo
];

const now = new Date();

export const mockSales: Sale[] = [
  {
    id: 's1',
    productId: '1',
    productName: 'Coxinha',
    quantity: 2,
    unitPrice: 6.0,
    totalPrice: 12.0,
    date: subHours(now, 2).toISOString(),
  },
  {
    id: 's2',
    productId: '4',
    productName: 'Refrigerante Cola Lata',
    quantity: 1,
    unitPrice: 5.0,
    totalPrice: 5.0,
    date: subHours(now, 3).toISOString(),
  },
  {
    id: 's3',
    productId: '3',
    productName: 'Pão de Queijo',
    quantity: 5,
    unitPrice: 4.0,
    totalPrice: 20.0,
    date: subDays(now, 2).toISOString(), // this week
  },
  {
    id: 's4',
    productId: '7',
    productName: 'Bolo de Chocolate (Fatia)',
    quantity: 2,
    unitPrice: 8.0,
    totalPrice: 16.0,
    date: subDays(now, 10).toISOString(), // this month
  },
  {
    id: 's5',
    productId: '2',
    productName: 'Esfiha de Carne',
    quantity: 10,
    unitPrice: 5.5,
    totalPrice: 55.0,
    date: subDays(now, 20).toISOString(), // this month
  },
  {
    id: 's6',
    productId: '9',
    productName: 'Brigadeiro',
    quantity: 4,
    unitPrice: 2.5,
    totalPrice: 10.0,
    date: subHours(now, 5).toISOString(), // today
  },
];
