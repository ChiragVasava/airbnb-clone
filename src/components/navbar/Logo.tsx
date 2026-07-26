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
        width={120}
        height={36}
        priority
        style={{ width: "120px", height: "36px" }}
        className="object-contain"
      />
    </Link>
  );
}
