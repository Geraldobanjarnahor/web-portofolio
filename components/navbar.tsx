import { anton } from "@/lib/fonts";

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Proyek", href: "#proyek" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-8 py-5">
      <a href="#beranda" className={`${anton.className} text-2xl tracking-wide`}>
        GH<span className="text-red-500">.</span>
      </a>
      <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-neutral-300 transition-colors hover:text-red-500"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}