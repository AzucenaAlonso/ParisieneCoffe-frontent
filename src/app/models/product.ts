// product.model.ts
export interface Product {
  _id?: string;
  name: string;               // nombre del producto (Ej: Croissant, Espresso)
  description?: string;       // descripción breve
  price: number;              // precio del producto
  imageUrl?: string;          // imagen del producto
  category: 'drink' | 'food' | 'merch';  // categoría
  stock?: number;             // cantidad disponible
  createdAt?: Date;
  updatedAt?: Date;
}
