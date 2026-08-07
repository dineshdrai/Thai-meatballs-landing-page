import Image from "next/image";

export default function BrandLogo({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-logo">
      <Image src="/images/thai-ghar-logo-transparent.png" alt="Thai Ghar Meatballs" fill priority={priority} sizes="130px" />
    </span>
  );
}
