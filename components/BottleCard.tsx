type Props = {
  name: string;
  tagline: string;
};

export default function BottleCard({ name, tagline }: Props) {
  return (
  <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300 bg-white">
    
    <div className="h-40 bg-gray-100 rounded-xl mb-4" />

    <h3 className="text-lg font-semibold text-[#0A2540]">
      {name}
    </h3>

    <p className="text-sm text-gray-500 mt-1">
      {tagline}
    </p>

  </div>
);
}