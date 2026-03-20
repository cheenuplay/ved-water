import designs from "../../data/designs.json";
import BottleCard from "../../components/BottleCard";
import Navbar from "../../components/Navbar";

export default function DesignsPage() {
  return (
    <main className="min-h-screen bg-white">
      
      <Navbar />

      <div className="px-6 py-10">
        <h1 className="text-4xl font-bold text-center text-[#0A2540]">
          Our Designs
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Explore our premium bottle styles crafted for every brand.
        </p>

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