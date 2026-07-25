import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center focus-visible:outline-none ${className}`}
      aria-label="Airbnb homepage"
    >
      <Image
        src="/logo/airbnb-logo.svg"
        alt="Airbnb"
        width={103}
        height={32}
        priority
        style={{ width: "103.4px", height: "32px" }}
        className="object-contain"
      />
    </Link>
  );
}
