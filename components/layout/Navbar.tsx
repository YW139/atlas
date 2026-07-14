import Link from "next/link";
import Logo from "./Logo";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Investment Guide", href: "/guides" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu */}
        <nav className="hidden gap-8 lg:flex">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-gray-300 transition hover:text-yellow-400"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/60123456789"
          className="rounded-full bg-yellow-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-yellow-400"
        >
          WhatsApp
        </a>
      </div>
      
    </header>
  );
}