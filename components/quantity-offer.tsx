"use client";
import { useState } from "react";
import OrderButton from "./order-button";
import { formatNPR, getProductTotal, product } from "@/lib/product";

export default function QuantityOffer() {
  const [quantity, setQuantity] = useState(1);
  const total = getProductTotal(quantity);
  return <div className="purchase-card">
    <div className="price-row"><div><span className="eyebrow">Starting at</span><strong>{formatNPR(product.unitPrice)}</strong><small>per 500g pack</small></div><span className="offer-tag">3 for Rs. 1,300</span></div>
    <div className="quantity-row"><span>Choose your packs</span><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div></div>
    {quantity === 3 && <p className="saving-note">You save Rs. 50 with the 3-pack offer.</p>}
    <div className="total-row"><span>Total</span><strong>{formatNPR(total)}</strong></div>
    <OrderButton quantity={quantity} className="button button-primary button-wide">Order Now <span>→</span></OrderButton>
    <p className="cod-note">Cash on Delivery • Free delivery inside Kathmandu Valley</p>
  </div>;
}
