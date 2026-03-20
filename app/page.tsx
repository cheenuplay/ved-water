import Footer from "../components/Footer";
import Link from "next/link";
import Navbar from "../components/Navbar";
import designs from "../data/designs.json";
import BottleCard from "../components/BottleCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-16">
       <section className="text-center py-20">
  
  <h1 className="text-6xl font-bold text-[#0A2540] leading-tight">
    Your Brand. <br /> Their Table.
  </h1>

  <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">
    Premium custom bottled water designed to elevate your brand
    presence across restaurants, events, and businesses.
  </p>

  <Link
  href="/order"
  className="inline-block mt-8 px-10 py-4 bg-[#0A2540] text-white rounded-full hover:opacity-90 transition duration-300 shadow-sm"
>
  Start Custom Order
</Link>

</section>

        <p className="text-center text-gray-500 mt-3">
          Premium custom bottled water for modern businesses.
        </p>
<h2 className="text-2xl font-semibold text-[#0A2540] text-center mt-10">
  Our Designs
</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
          {designs.map((item) => (
            <BottleCard
              key={item.id}
              name={item.name}
              tagline={item.tagline}
            />
          ))}
        </div>
      </div>

    </main> 
  );
}
<Footer />