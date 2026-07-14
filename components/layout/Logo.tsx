import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex flex-col">
      <span className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">
        IVAN WONG
      </span>

      <span className="text-xl font-bold text-white">
        KL NEW LAUNCH
      </span>
    </Link>
  );
}