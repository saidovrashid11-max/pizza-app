import { NextResponse } from "next/server";
import { orders, createOrder, updateOrderStatus } from "@/lib/data";

export async function GET() {
    return NextResponse.json(orders);
}

export async function POST(request: Request) {
    const body = await request.json();
    const order = createOrder(body.customerName || "Mijoz", body.customerPhone || "", body.items || []);
    return NextResponse.json(order, { status: 201 });
}

export async function PATCH(request: Request) {
    const body = await request.json();
    const order = updateOrderStatus(body.id, body.status || "pending");
    return NextResponse.json(order || null);
}
