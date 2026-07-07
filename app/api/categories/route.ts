import { NextResponse } from "next/server";
import { categories, createCategory, updateCategory, deleteCategory } from "@/lib/data";

export async function GET() {
    return NextResponse.json(categories);
}

export async function POST(request: Request) {
    const body = await request.json();
    const category = createCategory(body.name || "Untitled", body.description || "");
    return NextResponse.json(category, { status: 201 });
}

export async function PATCH(request: Request) {
    const body = await request.json();
    const category = updateCategory(body.id, body.name, body.description);
    return NextResponse.json(category || null);
}

export async function DELETE(request: Request) {
    const body = await request.json();
    deleteCategory(body.id);
    return NextResponse.json({ success: true });
}
