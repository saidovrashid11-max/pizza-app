"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import axios from "@/lib/axios";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Category, Food } from "@/lib/types";

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const selectedCategory = useStore((state) => state.selectedCategory);
  const setSelectedCategory = useStore((state) => state.setSelectedCategory);
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryRes, foodRes] = await Promise.all([
          axios.get<Category[]>("/api/categories"),
          axios.get<Food[]>("/api/foods"),
        ]);
        setCategories(categoryRes.data);
        setFoods(foodRes.data);
      } catch (error) {
        console.error(error);
        toast.error("Ma'lumotlarni yuklashda xatolik bo'ldi");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredFoods = useMemo(
    () =>
      selectedCategory
        ? foods.filter((food) => food.categoryId === selectedCategory)
        : foods,
    [foods, selectedCategory]
  );

  const handleAdd = (food: Food) => {
    addToCart({ id: food.id, name: food.name, price: food.price, categoryId: food.categoryId });
    toast.success(`${food.name} savatga qo'shildi`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-[2rem] bg-gradient-to-br from-orange-100 via-white to-slate-50 p-8 shadow-xl shadow-orange-200/50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:shadow-black/20">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-800 dark:bg-orange-500/15 dark:text-orange-200">
              Pizza market uchun eng zo‘r tanlov
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                Tez va qulay pizza va fastfood xarid qilish.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Kategoriyalar bo‘yicha saralash, savatga qo‘shish va buyurtma berish. Admin panel orqali kategoriya, taom va buyurtmalarni boshqarish.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/60 dark:bg-slate-950 dark:shadow-black/10">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Savatdagi mahsulotlar</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{useStore((state) => state.itemCount())}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/60 dark:bg-slate-950 dark:shadow-black/10">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Kategoriya bo‘yicha filtr</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{selectedCategory ? categories.find((cat) => cat.id === selectedCategory)?.name : "Barchasi"}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-slate-950/95 p-8 text-white shadow-xl shadow-black/20">
            <p className="text-sm uppercase tracking-[0.2em] text-orange-300">Bugungi taklif</p>
            <h2 className="mt-4 text-3xl font-semibold">Super pizza to‘plami</h2>
            <p className="mt-4 text-slate-300">Tovuq, pepperoni, pishloq va maxsus sous bilan tayyorlangan eng sevimli pizza.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-orange-500/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-orange-200">Yetkazib berish</p>
                <p className="mt-3 text-xl font-semibold">30 daqiqa ichida</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-orange-200">Minimal buyurtma</p>
                <p className="mt-3 text-xl font-semibold">$15.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Kategoriyalar</h2>
            <Button variant="outline" onClick={() => setSelectedCategory(null)}>
              Barchasi
            </Button>
          </div>
          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-500">Yuklanmoqda...</p>
            ) : (
              categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`block w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                    selectedCategory === category.id
                      ? "border-orange-500 bg-orange-50 text-orange-900 dark:border-orange-400 dark:bg-orange-500/10"
                      : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{category.name}</span>
                    <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100">{foods.filter((food) => food.categoryId === category.id).length}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{category.description}</p>
                </button>
              ))
            )}
          </div>
        </aside>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Menudagi taomlar</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">Siz uchun tavsiya</h2>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Jami taomlar</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{filteredFoods.length}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {loading ? (
              <p className="col-span-full text-sm text-slate-500">Ma'lumotlar yuklanmoqda...</p>
            ) : filteredFoods.length === 0 ? (
              <p className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">Tanlangan kategoriya bo‘yicha taom topilmadi.</p>
            ) : (
              filteredFoods.map((food) => (
                <Card key={food.id} className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-orange-600">{categories.find((cat) => cat.id === food.categoryId)?.name}</p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">{food.name}</h3>
                    </div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-200">🍕</div>
                  </div>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{food.description}</p>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-lg font-semibold text-slate-950 dark:text-white">${food.price.toFixed(2)}</p>
                    <Button onClick={() => handleAdd(food)}>Savatga qo‘shish</Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
