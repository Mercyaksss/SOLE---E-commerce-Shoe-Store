'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/Navbar/Navbar';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [shoe, setShoe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    // Fetch single shoe from API
    fetch(`https://shoe-store-api-dei7.onrender.com/api/shoes/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setShoe(data);
        setSelectedColor(data.colors[0]); // Set first color as default
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching shoe:', error);
        setLoading(false);
      });
  }, [params.id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart({ ...shoe, selectedSize, selectedColor });
    alert('Added to cart!');
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <p className="text-gray-400">Loading product...</p>
        </div>
      </>
    );
  }

  if (!shoe) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <p className="text-gray-400">Product not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Back Button */}
          <button
            onClick={() => router.push('/')}
            className="text-gray-400 hover:text-white mb-8 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Shop
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-white/5">
              <img
                src={shoe.image}
                alt={shoe.name}
                className="w-full h-[500px] object-cover rounded-xl"
              />
            </div>

            {/* Product Info */}
            <div>
              <p className="text-orange-500 text-sm font-semibold mb-2">{shoe.brand}</p>
              <h1 className="text-5xl font-bold text-white mb-4">{shoe.name}</h1>
              <p className="text-3xl font-bold text-white mb-6">${shoe.price}</p>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">{shoe.description}</p>

              {/* Color Selection */}
              <div className="mb-8">
                <label className="text-white font-semibold mb-3 block">Color</label>
                <div className="flex gap-3">
                  {shoe.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-2 rounded-lg border-2 transition capitalize ${
                        selectedColor === color
                          ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                          : 'border-white/10 bg-gray-800 text-gray-300 hover:border-orange-500/50'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <label className="text-white font-semibold mb-3 block">Size (US)</label>
                <div className="grid grid-cols-4 gap-3">
                  {shoe.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-lg border-2 transition font-semibold ${
                        selectedSize === size
                          ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                          : 'border-white/10 bg-gray-800 text-gray-300 hover:border-orange-500/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition"
              >
                Add to Cart
              </button>

              {/* Product Details */}
              <div className="mt-8 p-6 bg-gray-900/50 rounded-xl border border-white/5">
                <h3 className="text-white font-semibold mb-3">Product Details</h3>
                <ul className="text-gray-400 space-y-2">
                  <li>• Category: <span className="capitalize">{shoe.category}</span></li>
                  <li>• Gender: <span className="capitalize">{shoe.gender}</span></li>
                  <li>• Available Colors: {shoe.colors.join(', ')}</li>
                  <li>• Available Sizes: {shoe.sizes.join(', ')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}