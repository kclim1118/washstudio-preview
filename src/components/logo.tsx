import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Wash Studio home" className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/washstudio-logo.png"
        alt="Wash Studio"
        width={397}
        height={200}
        priority
        className="h-12 w-auto"
      />
    </Link>
  );
}
