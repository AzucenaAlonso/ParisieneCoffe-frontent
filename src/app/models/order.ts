// order.model.ts
import { Product } from './product';
import { User } from './user';

export interface OrderItem {
  product: Product;   // producto completo
  quantity: number;   // cantidad pedida
}

export interface Order {
  _id?: string;
  user: User | string;          // usuario que hizo el pedido (objeto o ID)
  items: OrderItem[];           // lista de productos con cantidad
  totalAmount: number;          // total a pagar
  status?: 'pending' | 'paid' | 'shipped' | 'delivered'; // estado del pedido
  createdAt?: Date;
}
