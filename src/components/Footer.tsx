import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="
      mt-24
      border-t
      border-white/10
      py-10
    "
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-2xl font-bold gradient-text">
          SPRINDEV
        </h2>

        <p className="mb-6 text-gray-400">
          Building Digital Products That Scale
        </p>

        <div className="flex gap-6">
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          © 2026 Sprindev Technologies.
        </p>
      </div>
    </footer>
  );
}