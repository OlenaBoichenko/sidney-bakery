import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products - Sidney Bakery",
  description: "Explore our selection of fresh breads, pastries, cakes, and more. All baked fresh daily in Sidney, BC.",
};

const products = [
  {
    id: 1,
    category: "Breads",
    items: [
      {
        name: "Artisan Sourdough",
        description: "Classic sourdough with a crispy crust and tangy flavor",
        price: "$8.50",
        image: "/images/products/sourdough.jpg",
      },
      {
        name: "Whole Wheat Loaf",
        description: "Hearty whole grain bread, perfect for sandwiches",
        price: "$7.00",
        image: "/images/products/whole-wheat.jpg",
      },
      {
        name: "Baguette",
        description: "Traditional French baguette with a golden crust",
        price: "$5.50",
        image: "/images/products/baguette.jpg",
      },
      {
        name: "Multigrain Bread",
        description: "Packed with seeds and grains for extra nutrition",
        price: "$7.50",
        image: "/images/products/multigrain.jpg",
      },
    ],
  },
  {
    id: 2,
    category: "Pastries",
    items: [
      {
        name: "Butter Croissants",
        description: "Flaky, buttery croissants baked fresh daily",
        price: "$4.50",
        image: "/images/products/croissants.jpg",
      },
      {
        name: "Pain au Chocolat",
        description: "Croissant filled with rich dark chocolate",
        price: "$5.00",
        image: "/images/products/pain-chocolat.jpg",
      },
      {
        name: "Danish Pastries",
        description: "Assorted fruit and cream cheese Danish",
        price: "$4.75",
        image: "/images/products/danish.jpg",
      },
      {
        name: "Cinnamon Rolls",
        description: "Warm, gooey cinnamon rolls with cream cheese frosting",
        price: "$5.50",
        image: "/images/products/cinnamon-rolls.jpg",
      },
    ],
  },
  {
    id: 3,
    category: "Cakes & Desserts",
    items: [
      {
        name: "Custom Birthday Cakes",
        description: "Made to order for your special celebration",
        price: "From $45",
        image: "/images/products/birthday-cake.jpg",
      },
      {
        name: "Chocolate Cake Slice",
        description: "Rich chocolate layer cake with ganache",
        price: "$6.50",
        image: "/images/products/chocolate-cake.jpg",
      },
      {
        name: "Fruit Tart",
        description: "Fresh seasonal fruit on vanilla custard",
        price: "$7.00",
        image: "/images/products/fruit-tart.jpg",
      },
      {
        name: "Cheesecake",
        description: "New York style cheesecake with berry compote",
        price: "$6.75",
        image: "/images/products/cheesecake.jpg",
      },
    ],
  },
  {
    id: 4,
    category: "Cookies & Treats",
    items: [
      {
        name: "Chocolate Chip Cookies",
        description: "Classic cookies with premium chocolate chunks",
        price: "$3.50",
        image: "/images/products/choc-chip-cookies.jpg",
      },
      {
        name: "Oatmeal Raisin Cookies",
        description: "Chewy oatmeal cookies with plump raisins",
        price: "$3.25",
        image: "/images/products/oatmeal-cookies.jpg",
      },
      {
        name: "Macarons",
        description: "Delicate French macarons in assorted flavors",
        price: "$12/box of 6",
        image: "/images/products/macarons.jpg",
      },
      {
        name: "Brownies",
        description: "Fudgy chocolate brownies with walnuts",
        price: "$4.50",
        image: "/images/products/brownies.jpg",
      },
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 text-center mb-6">
            Our Products
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            Everything baked fresh daily with premium ingredients and traditional methods
          </p>
        </div>
      </section>

      {/* Products Catalog */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.map((category) => (
            <div key={category.id} className="mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 border-b-4 border-amber-600 pb-2 inline-block">
                {category.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {category.items.map((product, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
                  >
                    <div className="relative h-48">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {product.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-amber-700">
                          {product.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Orders Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Custom Orders Welcome
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Planning a special event? We create custom cakes, pastry platters, and catering
            options for weddings, birthdays, and corporate events.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-amber-700 text-white px-8 py-3 rounded-lg hover:bg-amber-800 transition font-bold"
          >
            Contact Us for Custom Orders
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Order?</h2>
          <p className="text-xl mb-8">
            Place your order online for convenient pickup at our Sidney bakery.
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
