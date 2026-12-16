import Image from "next/image";
import Link from "next/link";

export function Logo({ href, light = false, className = "" }: { href: string; light?: boolean; className?: string }) {
  return (
    <Link href={href} className={`inline-flex shrink-0 items-center ${className}`} aria-label="Fertiva IVF — home">
      <Image
        src={light ? "/brand/logo-white.png" : "/brand/logo.png"}
        alt="Fertiva IVF"
        width={356}
        height={86}
        priority
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}
