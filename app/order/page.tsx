'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}

const availableProducts: Product[] = [
  {
    id: 1,
    name: "Artisan Sourdough",
    description: "Classic sourdough with a crispy crust",
    price: 8.50,
    image: "/images/products/sourdough.jpg",
    category: "Breads",
  },
  {
    id: 2,
    name: "Whole Wheat Loaf",
    description: "Hearty whole grain bread",
    price: 7.00,
    image: "/images/products/whole-wheat.jpg",
    category: "Breads",
  },
  {
    id: 3,
    name: "Butter Croissants",
    description: "Flaky, buttery croissants",
    price: 4.50,
    image: "/images/products/croissants.jpg",
    category: "Pastries",
  },
  {
    id: 4,
    name: "Pain au Chocolat",
    description: "Croissant with dark chocolate",
    price: 5.00,
    image: "/images/products/pain-chocolat.jpg",
    category: "Pastries",
  },
  {
    id: 5,
    name: "Cinnamon Rolls",
    description: "Warm cinnamon rolls with frosting",
    price: 5.50,
    image: "/images/products/cinnamon-rolls.jpg",
    category: "Pastries",
  },
  {
    id: 6,
    name: "Chocolate Chip Cookies",
    description: "Classic cookies with chocolate chunks",
    price: 3.50,
    image: "/images/products/choc-chip-cookies.jpg",
    category: "Cookies",
  },
  {
    id: 7,
    name: "Macarons (6-pack)",
    description: "French macarons in assorted flavors",
    price: 12.00,
    image: "/images/products/macarons.jpg",
    category: "Cookies",
  },
  {
    id: 8,
    name: "Baguette",
    description: "Traditional French baguette",
    price: 5.50,
    image: "/images/products/baguette.jpg",
    category: "Breads",
  },
];

export default function OrderPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    pickupDate: '',
    pickupTime: '',
    notes: '',
  });

  const categories = ['All', ...Array.from(new Set(availableProducts.map(p => p.category)))];

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', { customerInfo, cart, total: getTotalPrice() });
    setOrderSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setCart([]);
      setCustomerInfo({
        name: '',
        email: '',
        phone: '',
        pickupDate: '',
        pickupTime: '',
        notes: '',
      });
      setOrderSubmitted(false);
    }, 3000);
  };

  const filteredProducts = selectedCategory === 'All'
    ? availableProducts
    : availableProducts.filter(p => p.category === selectedCategory);

  if (orderSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="bg-white p-12 rounded-lg shadow-xl text-center max-w-md">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Received!</h2>
          <p className="text-gray-600 mb-4">
            Thank you for your order! We've received your request and will contact you
            shortly to confirm your pickup details.
          </p>
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to {customerInfo.email}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-4">
            Order Online
          </h1>
          <p className="text-lg text-gray-600 text-center">
            Select your items and pick them up fresh from our bakery
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2">
            {/* Category Filter */}
            <div className="mb-6 flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-amber-700 text-white'
                      : 'bg-white text-gray-700 hover:bg-amber-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-amber-700">
                        ${product.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart & Checkout Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Order</h2>

              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center border-b pb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{item.name}</h4>
                          <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 ml-2 hover:text-red-800"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span>Total:</span>
                      <span className="text-amber-700">${getTotalPrice()}</span>
                    </div>
                  </div>

                  {/* Customer Information Form */}
                  <form onSubmit={handleSubmitOrder} className="space-y-3">
                    <h3 className="font-bold text-gray-800 mb-3">Pickup Details</h3>

                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      required
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    />

                    <input
                      type="email"
                      placeholder="Email *"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      required
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    />

                    <input
                      type="tel"
                      placeholder="Phone *"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      required
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    />

                    <input
                      type="date"
                      value={customerInfo.pickupDate}
                      onChange={(e) => setCustomerInfo({...customerInfo, pickupDate: e.target.value})}
                      required
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    />

                    <select
                      value={customerInfo.pickupTime}
                      onChange={(e) => setCustomerInfo({...customerInfo, pickupTime: e.target.value})}
                      required
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    >
                      <option value="">Select Pickup Time *</option>
                      <option value="8:00 AM">8:00 AM</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                    </select>

                    <textarea
                      placeholder="Special requests or notes"
                      value={customerInfo.notes}
                      onChange={(e) => setCustomerInfo({...customerInfo, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600 text-sm"
                    ></textarea>

                    <button
                      type="submit"
                      className="w-full bg-amber-700 text-white py-3 rounded-lg hover:bg-amber-800 transition font-bold"
                    >
                      Place Order
                    </button>

                    <p className="text-xs text-gray-500 text-center">
                      No payment required. Pay when you pick up your order.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
