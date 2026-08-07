"use client";
import Image from "next/image";
import { useState } from "react";
import { product } from "@/lib/product";
export default function Gallery() {
 const [active, setActive] = useState(0);
 return <div className="gallery"><div className="gallery-main"><Image src={product.images[active]} alt={`${product.name} ${active + 1}`} fill sizes="(max-width: 800px) 100vw, 50vw" priority={active === 0}/></div><div className="gallery-thumbs">{product.images.map((src, i) => <button key={src} onClick={() => setActive(i)} className={active === i ? "active" : ""} aria-label={`Show product photo ${i + 1}`}><Image src={src} alt="" fill sizes="100px"/></button>)}</div></div>;
}
