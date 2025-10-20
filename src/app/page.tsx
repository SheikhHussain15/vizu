import Image from "next/image";
import Header from "@/components/header";
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Navbar */}
      <div>
        <Header />
      </div>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 md:px-20 bg-gray-50">
        <div className="max-w-xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Stylish Glasses for <span className="text-amber-800">Every Look</span>
          </h1>
          <p className="text-lg text-gray-600">
            Discover our premium collection of glasses designed to elevate your style and comfort.
          </p>
          <button className="px-6 py-3 bg-amber-600 text-white rounded-full text-lg font-medium hover:bg-amber-800 transition">
            Shop Now
          </button>
        </div>
        <div className="mt-10 md:mt-0">
          <img src="/images4.jpg" alt="Glasses" className="w-full max-w-xl rounded-xl shadow-lg" />
        </div>
      </section>

      {/* Featured Products */}
      <Link href='/cards'>
      <section className="px-8 md:px-20 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Glasses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="bg-neutral-50 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <Image
                src="/glasses1.png"
                alt="Glasses Hero"
                width={500}
                height={400}
                className="rounded-xl shadow-lg"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-xl font-semibold">Classic Frame {item}</h3>
                <p className="text-gray-600">Premium quality stylish glasses.</p>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold text-indigo-600">$99</span>
                  <button className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm hover:bg-indigo-700">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      </Link>

      {/* Testimonials */}
      <section className="bg-gray-50 px-8 md:px-20 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md">
              <p className="text-gray-600 mb-4">
                “Absolutely love my new glasses! Super comfortable and stylish.”
              </p>
              <h4 className="font-bold">Customer {i}</h4>
              <span className="text-sm text-gray-500">Verified Buyer</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold text-white">EyeWear</div>
          <ul className="flex gap-6">
            <li className="hover:text-white cursor-pointer">Privacy</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
          <p className="text-sm">© 2025 EyeWear. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
