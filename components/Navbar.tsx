import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-5 border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      
      <h1 className="text-lg font-semibold tracking-wide text-[#0A2540]">
        Ved Water
      </h1>

      <div className="flex gap-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-black">Home</Link>
<Link href="/designs" className="hover:text-black">Designs</Link>
<Link href="/order" className="hover:text-black">Order</Link>
      </div>

    </nav>
  );
}