"use client";
import Link from "next/link";
import { FormEvent, Suspense, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { formatNPR, getProductTotal, product } from "@/lib/product";
import BrandLogo from "@/components/brand-logo";

function CheckoutForm() {
  const search = useSearchParams(); const router = useRouter();
  const initialQty = Math.max(1, Number(search.get("qty")) || 1);
  const [quantity, setQuantity] = useState(initialQty); const [sending, setSending] = useState(false); const [error, setError] = useState("");
  const total = useMemo(() => getProductTotal(quantity), [quantity]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (sending) return; setError(""); setSending(true);
    const form = new FormData(event.currentTarget);
    const payload = { customerName: form.get("customerName"), phone: form.get("phone"), email: form.get("email"), location: form.get("location"), productName: product.name, quantity, pricePerPiece: product.unitPrice, totalPrice: total };
    try { const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); const body = await response.json(); if (!response.ok) throw new Error(body.error || "We could not submit your order. Please try again.");
      router.replace(`/thank-you?orderId=${encodeURIComponent(body.order.orderId)}&product=${encodeURIComponent(product.name)}&qty=${quantity}&total=${total}`);
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Please try again."); } finally { setSending(false); }
  }
  return <main className="checkout-page"><header className="checkout-header"><Link href="/" className="brand"><BrandLogo priority /></Link><span>Secure Cash on Delivery checkout</span></header><div className="checkout-shell"><section className="checkout-copy"><p className="kicker">ONE LAST STEP</p><h1>Your Thai feast is <em>almost home.</em></h1><p>Tell us where to deliver. We’ll call shortly to confirm your Cash on Delivery order.</p><div className="checkout-trust"><span>✓ Cash on Delivery</span><span>✓ Fast delivery</span><span>✓ Friendly support</span></div></section><section className="checkout-card"><div className="checkout-card-top"><h2>Order details</h2><span>Step 1 of 1</span></div><form onSubmit={submit} noValidate><div className="form-grid"><label>Full name<input required name="customerName" placeholder="Your full name" autoComplete="name"/></label><label>Phone number<input required name="phone" type="tel" placeholder="98XXXXXXXX" autoComplete="tel"/></label></div><label>Email address<input required name="email" type="email" placeholder="you@email.com" autoComplete="email"/></label><label>Exact location<textarea required name="location" placeholder="Kindly share your exact location" rows={3}/></label><div className="order-summary"><div><span>Product</span><b>{product.name}</b></div><div className="qty-picker"><span>Quantity</span><div><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b><button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div></div><div><span>Price per pack</span><b>{formatNPR(product.unitPrice)}</b></div><div className="summary-total"><span>Total price</span><b>{formatNPR(total)}</b></div></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary button-wide" disabled={sending}>{sending ? "Submitting Order..." : "Order Now"} <span>→</span></button><p className="checkout-note">By ordering, you agree that our sales representative may call to confirm your order.</p></form></section></div></main>;
}

export default function CheckoutPage() { return <Suspense><CheckoutForm /></Suspense>; }
