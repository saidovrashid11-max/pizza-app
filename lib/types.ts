export type Category = {
    id: string;
    name: string;
    description: string;
};

export type Food = {
    id: string;
    name: string;
    description: string;
    categoryId: string;
    price: number;
    image: string;
};

export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
    categoryId: string;
};

export type OrderStatus = "pending" | "preparing" | "delivered" | "cancelled";

export type Order = {
    id: string;
    items: CartItem[];
    total: number;
    customerName: string;
    customerPhone: string;
    status: OrderStatus;
    createdAt: string;
};
