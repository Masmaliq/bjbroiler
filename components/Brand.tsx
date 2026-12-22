import Link from "next/link";
import Image from "next/image";
import { company } from "../config";

export default function Brand() {
  return (
    <Link href="/#home" className="brand flex items-center">
      <Image
        src="/images/logo-burgundy.webp"
        alt={company.name}
        width={1059}
        height={1007}
        sizes="(max-width: 760px) 55px, 80px"
        loading="eager"
      />
    </Link>
  );
}
