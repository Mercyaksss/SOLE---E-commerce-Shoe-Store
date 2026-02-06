'use client';
import './globals.css'
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ProductCard from './components/ProductCard/ProductCard';
import FilterSidebar from './components/FilterSidebar/FilterSidebar';

export default function Home() {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchShoes = (filters = {}) => {
    setLoading(true);
    
    // Build query string from filters
    const params = new URLSearchParams();
    if (filters.brand) params.append('brand', filters.brand);
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

    const queryString = params.toString();
    const url = `https://shoe-store-api-dei7.onrender.com/api/shoes${queryString ? '?' + queryString : ''}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setShoes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching shoes:', error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchShoes();
  }, []);

  const handleFilterChange = (filters) => {
    fetchShoes(filters);
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        
        {/* Products Section with Filters */}
        <section id="products" className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-white mb-8">Featured Shoes</h2>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <FilterSidebar onFilterChange={handleFilterChange} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {loading ? (
                <p className="text-gray-400">Loading products...</p>
              ) : shoes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {shoes.map(shoe => (
                    <ProductCard key={shoe.id} shoe={shoe} />
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No shoes found matching your filters.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}