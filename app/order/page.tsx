"use client";

import Navbar from "../../components/Navbar";

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-white">
      
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-12">
        
        <h1 className="text-3xl font-bold text-[#0A2540] text-center">
          Custom Order
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Tell us about your requirements and we’ll get back to you.
        </p>

        <form
          className="mt-8 flex flex-col gap-4"
          onSubmit={async (e) => {
            e.preventDefault();

            const form = e.target as HTMLFormElement;
            const formData = new FormData(form);

            const data = {
              businessName: formData.get("businessName"),
              quantity: formData.get("quantity"),
              contact: formData.get("contact"),
              details: formData.get("details"),
            };

            await fetch("/api/order", {
              method: "POST",
              body: JSON.stringify(data),
            });

            alert("Request sent successfully!");

            form.reset();
          }}
        >
          <input
            name="businessName"
            type="text"
            placeholder="Business Name"
            className="border p-3 rounded-lg w-full outline-none text-black bg-white"
          />

          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            className="border p-3 rounded-lg w-full outline-none text-black bg-white"
          />

          <input
            name="contact"
            type="text"
            placeholder="Contact Info"
            className="border p-3 rounded-lg w-full outline-none text-black bg-white"
          />

          <textarea
            name="details"
            placeholder="Additional Details"
            className="border p-3 rounded-lg w-full outline-none text-black bg-white"
          />

          <button className="mt-4 bg-[#0A2540] text-white py-3 rounded-lg hover:opacity-90">
            Submit Request
          </button>
        </form>

      </div>

    </main>
  );
}