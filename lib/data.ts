import { Category, CartItem, Food, Order, OrderStatus } from "./types";

export let categories: Category[] = [
    { id: "pizza", name: "Pizza", description: "Yangi ta’mli klassik va maxsus pizzalar" },
    { id: "burger", name: "Burger", description: "Qiyma go’shtli va tovuqli burgerlar" },
    { id: "sides", name: "Sides", description: "Achchiq, kartoshka va salatlar" },
    { id: "drinks", name: "Ichimliklar", description: "Sovuq va issiq ichimliklar" },
];

export let foods: Food[] = [
    {
        id: "margherita",
        name: "Margherita",
        description: "Taze mozzarella, pomidor sousi va reyhan bilan.",
        categoryId: "pizza",
        price: 18,
        image: "/pizza-1.jpg",
    },
    {
        id: "pepperoni",
        name: "Pepperoni",
        description: "Achchiq pepperoni va eritilgan pishloq bilan.",
        categoryId: "pizza",
        price: 22,
        image: "/pizza-2.jpg",
    },
    {
        id: "bbq-chicken",
        name: "BBQ Chicken",
        description: "Tovuq, BBQ sous va qizil piyoz bilan.",
        categoryId: "pizza",
        price: 24,
        image: "/pizza-3.jpg",
    },
    {
        id: "classic-burger",
        name: "Classic Burger",
        description: "Juicy mol go’shti, kiyik bar, pomidor va piyoz.",
        categoryId: "burger",
        price: 19,
        image: "/burger-1.jpg",
    },
    {
        id: "cheese-burger",
        name: "Cheese Burger",
        description: "Qalin kotlet va eritilgan pishloq bilan.",
        categoryId: "burger",
        price: 20,
        image: "/burger-2.jpg",
    },
    {
        id: "french-fries",
        name: "French Fries",
        description: "Qovurilgan kartoshka, achchiq-ketchup bilan.",
        categoryId: "sides",
        price: 6,
        image: "/sides-1.jpg",
    },
    {
        id: "cheesy-bread",
        name: "Cheesy Bread",
        description: "Issiq pishloqli noncha.",
        categoryId: "sides",
        price: 8,
        image: "/sides-2.jpg",
    },
    {
        id: "ice-tea",
        name: "Ice Tea",
        description: "Muzli limon va uzum lazzati.",
        categoryId: "drinks",
        price: 5,
        image: "/drinks-1.jpg",
    },
];

export let orders: Order[] = [];

export function createCategory(name: string, description: string) {
    const id = name.toLowerCase().replace(/\s+/g, "-");
    const category: Category = { id, name, description };
    categories = [...categories, category];
    return category;
}

export function updateCategory(id: string, name: string, description: string) {
    categories = categories.map((category) =>
        category.id === id ? { ...category, name, description } : category
    );
    return categories.find((category) => category.id === id);
}

export function deleteCategory(id: string) {
    categories = categories.filter((category) => category.id !== id);
    foods = foods.filter((food) => food.categoryId !== id);
}

export function createFood(payload: Omit<Food, "id">) {
    const id = payload.name.toLowerCase().replace(/\s+/g, "-");
    const food: Food = { id, ...payload };
    foods = [...foods, food];
    return food;
}

export function updateFood(id: string, payload: Partial<Omit<Food, "id">>) {
    foods = foods.map((food) => (food.id === id ? { ...food, ...payload } : food));
    return foods.find((food) => food.id === id);
}

export function deleteFood(id: string) {
    foods = foods.filter((food) => food.id !== id);
}

export function createOrder(customerName: string, customerPhone: string, items: CartItem[]) {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order: Order = {
        id: crypto.randomUUID(),
        items: items.map((item) => ({ ...item })),
        total,
        customerName,
        customerPhone,
        status: "pending",
        createdAt: new Date().toISOString(),
    };
    orders = [order, ...orders];
    return order;
}

export function updateOrderStatus(id: string, status: OrderStatus) {
    orders = orders.map((order) => (order.id === id ? { ...order, status } : order));
    return orders.find((order) => order.id === id);
}
