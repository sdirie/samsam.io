import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/bio", label: "Bio" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="border-b border-gray-200">
      <div className="max-w-2xl mx-auto px-6 py-4 flex items-center gap-6">
        <Link href="/" className="font-semibold text-sm">
          samsam.io
        </Link>
        <div className="flex gap-5 text-sm text-gray-500">
          {links.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-gray-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
