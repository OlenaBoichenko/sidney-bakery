import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Sidney Bakery",
  description: "Learn about Sidney Bakery's story, our passion for baking, and our commitment to quality in Sidney, BC.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 text-center mb-6">
            Our Story
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            A family tradition of baking excellence in the heart of Sidney, BC
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/about/bakery-interior.jpg"
                alt="Inside Sidney Bakery"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Baking with Passion Since Day One
              </h2>
              <p className="text-gray-600 mb-4">
                Sidney Bakery began as a dream to bring authentic, homemade baked goods
                to our beloved community in Sidney, BC. What started in a small home
                kitchen has grown into a cherished local bakery, but our commitment to
                quality and tradition remains unchanged.
              </p>
              <p className="text-gray-600 mb-4">
                Every morning, we wake up before dawn to prepare fresh bread, pastries,
                and cakes using time-honored recipes and techniques. We believe that
                great baking comes from passion, quality ingredients, and attention to
                detail.
              </p>
              <p className="text-gray-600">
                Our mission is simple: to create delicious, wholesome baked goods that
                bring joy to your day and warmth to your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Local & Sustainable
              </h3>
              <p className="text-gray-600">
                We source our ingredients locally whenever possible, supporting BC farmers
                and reducing our environmental impact.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">👨‍🍳</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Traditional Craftsmanship
              </h3>
              <p className="text-gray-600">
                Our bakers use traditional methods and recipes passed down through
                generations, ensuring authentic taste and quality.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Community First
              </h3>
              <p className="text-gray-600">
                We're proud to be part of the Sidney community, and we're committed to
                serving our neighbors with warmth and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Meet Our Bakers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/about/baker-1.jpg"
                  alt="Head Baker"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Sarah Johnson</h3>
              <p className="text-amber-700 font-semibold">Head Baker</p>
              <p className="text-gray-600 mt-2">
                With 15 years of experience, Sarah brings passion and expertise to every loaf.
              </p>
            </div>
            <div className="text-center">
              <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/about/baker-2.jpg"
                  alt="Pastry Chef"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Michael Chen</h3>
              <p className="text-amber-700 font-semibold">Pastry Chef</p>
              <p className="text-gray-600 mt-2">
                Michael's creative pastries and desserts delight customers every day.
              </p>
            </div>
            <div className="text-center">
              <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/about/baker-3.jpg"
                  alt="Baker"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Emma Rodriguez</h3>
              <p className="text-amber-700 font-semibold">Baker</p>
              <p className="text-gray-600 mt-2">
                Emma specializes in artisan breads and sourdough starters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Visit Us Today</h2>
          <p className="text-xl mb-8">
            Come experience the warmth and aroma of fresh-baked goods at Sidney Bakery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-white text-amber-700 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-bold"
            >
              Get Directions
            </a>
            <a
              href="/products"
              className="inline-block bg-amber-800 text-white px-8 py-3 rounded-lg hover:bg-amber-900 transition font-bold"
            >
              View Our Products
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
