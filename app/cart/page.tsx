"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import axios from "@/lib/axios";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CartPage() {
    const cart = useStore((state) => state.cart);
    const updateQuantity = useStore((state) => state.updateQuantity);
    const removeFromCart = useStore((state) => state.removeFromCart);
    const clearCart = useStore((state) => state.clearCart);
    const total = useMemo(
        () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [cart]
    );

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name || !phone) {
            toast.error("Iltimos, ism va telefonni kiriting.");
            return;
        }
        if (cart.length === 0) {
            toast.error("Savat bo'sh.");
            return;
        }

        setSubmitting(true);
        try {
            await axios.post("/api/orders", {
                customerName: name,
                customerPhone: phone,
                items: cart,
            });
            toast.success("Buyurtma qabul qilindi!");
            clearCart();
            setName("");
            setPhone("");
        } catch (error) {
            console.error(error);
            toast.error("Buyurtma yuborishda xatolik.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
                <div className="space-y-6">
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Savat</h1>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Bu yerda siz tanlagan taomlar va ularning miqdorlarini ko‘rishingiz mumkin.</p>
                    </div>

                    {cart.length === 0 ? (
                        <Card className="text-center">
                            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Savat bo'sh</h2>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Bosh sahifaga qayting va o'zingiz yoqtirgan taomlarni tanlang.</p>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {cart.map((item) => (
                                <Card key={item.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-lg font-semibold text-slate-950 dark:text-white">{item.name}</p>
                                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.quantity} x ${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                                        <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-950 dark:text-white">{item.quantity}</span>
                                        <Button variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                                        <Button variant="ghost" onClick={() => removeFromCart(item.id)}>O'chirish</Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <Card className="space-y-6">
                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-orange-600">Umumiy</p>
                            <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">${total.toFixed(2)}</h2>
                        </div>
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ismingiz" />
                            <Input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Telefon raqamingiz" />
                            <Button type="submit" disabled={submitting}>
                                {submitting ? "Yuborilmoqda..." : "Buyurtma berish"}
                            </Button>
                        </form>
                    </Card>
                    <Card className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Buyurtma haqida</h3>
                        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">Istalgan vaqtda savatni yangilang, miqdorni ko'paytiring yoki kamaytiring. Admin sahifada buyurtmalarni kuzatishingiz mumkin.</p>
                    </Card>
                </div>
            </div>
        </section>
    );
}
