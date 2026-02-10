export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  location: string;
  unit: string;
  cost: number;
  price: number;
  stock: number;
  lowStockThreshold: number;
  updatedAt: string;
};

export type ActivityType = 'create' | 'edit' | 'stock_in' | 'stock_out' | 'low_stock';

export type ActivityEntry = {
  id: string;
  type: ActivityType;
  productId: string;
  productName: string;
  quantity: number;
  timestamp: string;
  note?: string;
};
