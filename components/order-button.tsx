"use client";
import { useRouter } from "next/navigation";
import { product, getProductTotal } from "@/lib/product";

export default function OrderButton({ quantity = 1, children, className = "" }: { quantity?: number; children: React.ReactNode; className?: string }) {
  const router = useRouter();
  const go = () => router.push(`/checkout?product=${encodeURIComponent(product.name)}&qty=${quantity}&price=${product.unitPrice}&total=${getProductTotal(quantity)}`);
  return <button onClick={go} className={className}>{children}</button>;
}
