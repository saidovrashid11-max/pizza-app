import { NextResponse } from "next/server";
import { foods, createFood, updateFood, deleteFood } from "@/lib/data";

export async function GET() {
    return NextResponse.json(foods);
}

export async function POST(request: Request) {
    const body = await request.json();
    const food = createFood({
        name: body.name || "Untitled",
        description: body.description || "",
        categoryId: body.categoryId || "pizza",
        price: Number(body.price) || 0,
        image: body.image || "/pizza-1.jpg",
    });
    return NextResponse.json(food, { status: 201 });
}

export async function PATCH(request: Request) {
    const body = await request.json();
    const food = updateFood(body.id, {
        name: body.name,
        description: body.description,
        categoryId: body.categoryId,
        price: body.price ? Number(body.price) : undefined,
        image: body.image,
    });
    return NextResponse.json(food || null);
}

export async function DELETE(request: Request) {
    const body = await request.json();
    deleteFood(body.id);
    return NextResponse.json({ success: true });
}
