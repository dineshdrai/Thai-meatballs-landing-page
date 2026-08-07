import { NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/google-sheets";
import { sendOrderEmails } from "@/lib/email";
import { newOrder, orderSchema } from "@/lib/order";
export const runtime = "nodejs";
export async function POST(request: Request) { try { const body = await request.json(); const parsed = orderSchema.safeParse(body); if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid order data." }, { status: 400 }); const order = newOrder(parsed.data); await appendOrderToSheet(order); await sendOrderEmails(order); return NextResponse.json({ success: true, order: { orderId: order.orderId } }, { status: 201 }); } catch (error) { console.error("Order submission failed:", error); return NextResponse.json({ error: "We could not submit your order right now. Please check your connection and try again." }, { status: 500 }); } }
