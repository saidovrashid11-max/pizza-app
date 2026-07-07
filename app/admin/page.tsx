"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import axios from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Category, Food, Order, OrderStatus } from "@/lib/types";

const orderStatuses: OrderStatus[] = ["pending", "preparing", "delivered", "cancelled"];

export default function AdminPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [foods, setFoods] = useState<Food[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [categoryName, setCategoryName] = useState("");
    const [categoryDescription, setCategoryDescription] = useState("");
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
    const [foodName, setFoodName] = useState("");
    const [foodDescription, setFoodDescription] = useState("");
    const [foodCategoryId, setFoodCategoryId] = useState("");
    const [foodPrice, setFoodPrice] = useState("");
    const [foodImage, setFoodImage] = useState("/pizza-1.jpg");
    const [editingFoodId, setEditingFoodId] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [categoryRes, foodRes, orderRes] = await Promise.all([
                    axios.get<Category[]>("/api/categories"),
                    axios.get<Food[]>("/api/foods"),
                    axios.get<Order[]>("/api/orders"),
                ]);
                setCategories(categoryRes.data);
                setFoods(foodRes.data);
                setOrders(orderRes.data);
                if (categoryRes.data.length > 0) {
                    setFoodCategoryId(categoryRes.data[0].id);
                }
            } catch (error) {
                toast.error("Ma'lumotlarni yuklashda xatolik.");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const refreshData = async () => {
        const [categoryRes, foodRes, orderRes] = await Promise.all([
            axios.get<Category[]>("/api/categories"),
            axios.get<Food[]>("/api/foods"),
            axios.get<Order[]>("/api/orders"),
        ]);
        setCategories(categoryRes.data);
        setFoods(foodRes.data);
        setOrders(orderRes.data);
    };

    const handleCategorySave = async () => {
        if (!categoryName) {
            toast.error("Kategoriya nomini kiriting.");
            return;
        }
        try {
            if (editingCategoryId) {
                await axios.patch("/api/categories", {
                    id: editingCategoryId,
                    name: categoryName,
                    description: categoryDescription,
                });
                toast.success("Kategoriya yangilandi.");
            } else {
                await axios.post("/api/categories", {
                    name: categoryName,
                    description: categoryDescription,
                });
                toast.success("Kategoriya yaratildi.");
            }
            setCategoryName("");
            setCategoryDescription("");
            setEditingCategoryId(null);
            await refreshData();
        } catch (error) {
            toast.error("Kategoriya saqlashda xato.");
        }
    };

    const handleCategoryEdit = (category: Category) => {
        setEditingCategoryId(category.id);
        setCategoryName(category.name);
        setCategoryDescription(category.description);
    };

    const handleCategoryDelete = async (id: string) => {
        try {
            await axios.delete("/api/categories", { data: { id } });
            toast.success("Kategoriya o'chirildi.");
            setEditingCategoryId(null);
            setCategoryName("");
            setCategoryDescription("");
            await refreshData();
        } catch (error) {
            toast.error("Kategoriya o'chirishda xatolik.");
        }
    };

    const handleFoodSave = async () => {
        if (!foodName || !foodCategoryId || !foodPrice) {
            toast.error("Taomni to'liq kiriting.");
            return;
        }
        try {
            if (editingFoodId) {
                await axios.patch("/api/foods", {
                    id: editingFoodId,
                    name: foodName,
                    description: foodDescription,
                    categoryId: foodCategoryId,
                    price: Number(foodPrice),
                    image: foodImage,
                });
                toast.success("Taom yangilandi.");
            } else {
                await axios.post("/api/foods", {
                    name: foodName,
                    description: foodDescription,
                    categoryId: foodCategoryId,
                    price: Number(foodPrice),
                    image: foodImage,
                });
                toast.success("Taom yaratildi.");
            }
            setFoodName("");
            setFoodDescription("");
            setFoodPrice("");
            setFoodImage("/pizza-1.jpg");
            setEditingFoodId(null);
            await refreshData();
        } catch (error) {
            toast.error("Taom saqlashda xatolik.");
        }
    };

    const handleFoodEdit = (food: Food) => {
        setEditingFoodId(food.id);
        setFoodName(food.name);
        setFoodDescription(food.description);
        setFoodCategoryId(food.categoryId);
        setFoodPrice(food.price.toString());
        setFoodImage(food.image);
    };

    const handleFoodDelete = async (id: string) => {
        try {
            await axios.delete("/api/foods", { data: { id } });
            toast.success("Taom o'chirildi.");
            setEditingFoodId(null);
            await refreshData();
        } catch (error) {
            toast.error("Taom o'chirishda xatolik.");
        }
    };

    const handleStatusChange = async (orderId: string, status: OrderStatus) => {
        try {
            await axios.patch("/api/orders", { id: orderId, status });
            toast.success("Buyurtma holati yangilandi.");
            await refreshData();
        } catch (error) {
            toast.error("Holatni yangilashda xatolik.");
        }
    };

    const orderCount = useMemo(() => orders.length, [orders]);

    return (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="space-y-6">
                <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                    <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Admin panel</h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Kategoriya, taom va buyurtmalarni boshqarish.</p>
                </div>

                <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <Card className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Kategoriya CRUD</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Yangi kategoriya qo'shish, tahrirlash va o'chirish.</p>
                            </div>
                        </div>
                        <div className="grid gap-3">
                            <Input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="Kategoriya nomi" />
                            <Textarea value={categoryDescription} onChange={(event) => setCategoryDescription(event.target.value)} placeholder="Kategoriya ta'rifi" />
                            <div className="flex flex-wrap gap-3">
                                <Button onClick={handleCategorySave}>{editingCategoryId ? "Yangilash" : "Yaratish"}</Button>
                                {editingCategoryId ? (
                                    <Button variant="outline" onClick={() => {
                                        setEditingCategoryId(null);
                                        setCategoryName("");
                                        setCategoryDescription("");
                                    }}>
                                        Bekor qilish
                                    </Button>
                                ) : null}
                            </div>
                        </div>
                        <div className="space-y-3">
                            {loading ? (
                                <p className="text-sm text-slate-500">Yuklanmoqda...</p>
                            ) : categories.length === 0 ? (
                                <p className="text-sm text-slate-500">Kategoriya mavjud emas.</p>
                            ) : (
                                categories.map((category) => (
                                    <div key={category.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <div>
                                                <p className="text-lg font-semibold text-slate-950 dark:text-white">{category.name}</p>
                                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{category.description}</p>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                <Button variant="outline" onClick={() => handleCategoryEdit(category)}>Tahrirlash</Button>
                                                <Button variant="ghost" onClick={() => handleCategoryDelete(category.id)}>O'chirish</Button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>

                    <Card className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Foods CRUD</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Taom qo'shish, tahrirlash, o'chirish.</p>
                            </div>
                        </div>
                        <div className="grid gap-3">
                            <Input value={foodName} onChange={(event) => setFoodName(event.target.value)} placeholder="Taom nomi" />
                            <Textarea value={foodDescription} onChange={(event) => setFoodDescription(event.target.value)} placeholder="Taom tavsifi" />
                            <Input value={foodPrice} onChange={(event) => setFoodPrice(event.target.value)} placeholder="Narx" type="number" min="0" />
                            <Input value={foodImage} onChange={(event) => setFoodImage(event.target.value)} placeholder="Rasm URL" />
                            <label className="text-sm text-slate-500 dark:text-slate-400">
                                Kategoriya
                                <select
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-orange-400 dark:focus:ring-orange-500/20"
                                    value={foodCategoryId}
                                    onChange={(event) => setFoodCategoryId(event.target.value)}
                                >
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>{category.name}</option>
                                    ))}
                                </select>
                            </label>
                            <div className="flex flex-wrap gap-3">
                                <Button onClick={handleFoodSave}>{editingFoodId ? "Yangilash" : "Yaratish"}</Button>
                                {editingFoodId ? (
                                    <Button variant="outline" onClick={() => {
                                        setEditingFoodId(null);
                                        setFoodName("");
                                        setFoodDescription("");
                                        setFoodPrice("");
                                        setFoodImage("/pizza-1.jpg");
                                    }}>
                                        Bekor qilish
                                    </Button>
                                ) : null}
                            </div>
                        </div>
                        <div className="space-y-3">
                            {loading ? (
                                <p className="text-sm text-slate-500">Yuklanmoqda...</p>
                            ) : foods.length === 0 ? (
                                <p className="text-sm text-slate-500">Hech qanday taom yo'q.</p>
                            ) : (
                                foods.map((food) => (
                                    <div key={food.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <div>
                                                <p className="text-lg font-semibold text-slate-950 dark:text-white">{food.name}</p>
                                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{food.description}</p>
                                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Narx: ${food.price.toFixed(2)}</p>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                <Button variant="outline" onClick={() => handleFoodEdit(food)}>Tahrirlash</Button>
                                                <Button variant="ghost" onClick={() => handleFoodDelete(food.id)}>O'chirish</Button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </div>

                <Card className="space-y-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Buyurtmalarni kuzatish</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Admin buyurtma holatini yangilaydi.</p>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                            Umumiy buyurtmalar: {orderCount}
                        </div>
                    </div>
                    {loading ? (
                        <p className="text-sm text-slate-500">Yuklanmoqda...</p>
                    ) : orders.length === 0 ? (
                        <p className="text-sm text-slate-500">Hozircha buyurtma yo'q.</p>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <p className="text-lg font-semibold text-slate-950 dark:text-white">{order.customerName}</p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Telefon: {order.customerPhone}</p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Jami: ${order.total.toFixed(2)}</p>
                                        </div>
                                        <Badge>{order.status}</Badge>
                                    </div>
                                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                        <div className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Buyurtma vaqti</p>
                                            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{new Date(order.createdAt).toLocaleString()}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Holatni yangilang</p>
                                            <div className="flex flex-wrap gap-2">
                                                {orderStatuses.map((status) => (
                                                    <Button key={status} variant={order.status === status ? "default" : "outline"} onClick={() => handleStatusChange(order.id, status)}>
                                                        {status}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </section>
    );
}
