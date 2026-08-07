export const product = {
  name: "Thai Buff Meatballs",
  brand: "Thai Ghar Buff Meatballs",
  unitPrice: 450,
  offerQuantity: 3,
  offerPrice: 1300,
  images: [
    "/images/thai-buff-meatballs-pack.png",
    "/images/thai-buff-meatballs-collage.png",
    "/images/thai-buff-meatballs-fried.png",
    "/images/thai-buff-meatballs-skewers.png",
  ],
};

export function getProductTotal(quantity: number) {
  return quantity === product.offerQuantity ? product.offerPrice : quantity * product.unitPrice;
}

export function formatNPR(amount: number) {
  return new Intl.NumberFormat("en-NP", { style: "currency", currency: "NPR", maximumFractionDigits: 0 }).format(amount).replace("NPR", "Rs.");
}
