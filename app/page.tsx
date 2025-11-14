import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-orange-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
                Fresh Baked Goodness
                <span className="text-amber-700"> Daily</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Welcome to Sidney Bakery - where every loaf is baked with love and tradition.
                Serving the Sidney, BC community with artisan breads, pastries, and cakes since day one.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/order"
                  className="bg-amber-700 text-white px-8 py-3 rounded-lg hover:bg-amber-800 transition text-center font-semibold"
                >
                  Order Online
                </Link>
                <Link
                  href="/products"
                  className="bg-white text-amber-700 border-2 border-amber-700 px-8 py-3 rounded-lg hover:bg-amber-50 transition text-center font-semibold"
                >
                  View Products
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/hero/bakery-hero.jpg"
                alt="Fresh baked bread and pastries"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Sidney Bakery?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🥖</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Fresh Daily</h3>
              <p className="text-gray-600">
                All our products are baked fresh every morning using traditional methods and recipes.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🌾</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Quality Ingredients</h3>
              <p className="text-gray-600">
                We use only the finest locally-sourced ingredients to ensure the best taste and quality.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Made with Love</h3>
              <p className="text-gray-600">
                Every item is handcrafted with care and passion for our Sidney community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Our Specialties
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Artisan Sourdough", image: "/images/products/sourdough.jpg" },
              { name: "Croissants", image: "/images/products/croissants.jpg" },
              { name: "Custom Cakes", image: "/images/products/cakes.jpg" },
              { name: "Fresh Pastries", image: "/images/products/pastries.jpg" },
            ].map((product) => (
              <div key={product.name} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative h-48">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block bg-amber-700 text-white px-8 py-3 rounded-lg hover:bg-amber-800 transition font-semibold"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Hear from our happy customers in Sidney
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-amber-50 p-6 rounded-lg shadow-md border-l-4 border-amber-600">
              <p className="text-gray-700 mb-4 italic">
                "The sourdough bread here is absolutely incredible! It's perfectly crusty on the outside and soft inside. We come here every Saturday morning and it's become a family tradition."
              </p>
              <p className="font-bold text-gray-800">— Sarah Mitchell</p>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg shadow-md border-l-4 border-amber-600">
              <p className="text-gray-700 mb-4 italic">
                "Best croissants I've had outside of France! The staff is always friendly and everything is so fresh. Their custom cakes are beautiful and delicious too."
              </p>
              <p className="font-bold text-gray-800">— James Chen</p>
            </div>
            <div className="bg-amber-50 p-6 rounded-lg shadow-md border-l-4 border-amber-600">
              <p className="text-gray-700 mb-4 italic">
                "Sidney Bakery is a gem in our community. The pastries are always fresh and the quality is outstanding. I especially love their cinnamon rolls on Sunday mornings!"
              </p>
              <p className="font-bold text-gray-800">— Emily Robertson</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Order?</h2>
          <p className="text-xl mb-8">
            Place your order online and pick it up fresh from our bakery in Sidney, BC.
          </p>
          <Link
            href="/order"
            className="inline-block bg-white text-amber-700 px-10 py-4 rounded-lg hover:bg-gray-100 transition font-bold text-lg"
          >
            Order Now
          </Link>
        </div>
      </section>
    </div>
  );
}
