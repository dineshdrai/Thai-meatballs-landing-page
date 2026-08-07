"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { formatNPR, product } from "@/lib/product";
import BrandLogo from "@/components/brand-logo";
function ThankYouContent() { const p = useSearchParams(); const quantity = Number(p.get("qty")) || 1; const total = Number(p.get("total")) || product.unitPrice; return <main className="thanks-page"><div className="thanks-card"><BrandLogo priority /><div className="success-mark">✓</div><p className="kicker">ORDER RECEIVED</p><h1>Thank you for your <em>order!</em></h1><p className="thanks-intro">Our sales representative will call you soon to confirm your order.</p><div className="thanks-order"><div><span>Order ID</span><b>{p.get("orderId") || "Processing"}</b></div><div><span>Product</span><b>{p.get("product") || product.name}</b></div><div><span>Quantity</span><b>{quantity} {quantity === 1 ? "pack" : "packs"}</b></div><div><span>Total price</span><b>{formatNPR(total)}</b></div><div><span>Payment method</span><b>Cash On Delivery</b></div></div><Link className="button button-primary" href="/">Back to Home <span>→</span></Link><p className="thanks-foot">Thank you for choosing Thai Ghar.</p></div></main>; }
export default function ThankYouPage() { return <Suspense><ThankYouContent /></Suspense>; }
