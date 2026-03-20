export default function Footer() {
  return (
    <footer className="border-t mt-20 py-8 text-center text-sm text-gray-500">
      <p>© {new Date().getFullYear()} Ved Water</p>
      <p className="mt-2">Premium custom bottled water for modern businesses.</p>
    </footer>
  );
}