'use client';

import { useState, useEffect } from 'react';

export default function FilterSidebar({ onFilterChange }) {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  useEffect(() => {
    // Fetch brands and categories
    fetch('https://shoe-store-api-dei7.onrender.com/api/brands')
      .then(res => res.json())
      .then(data => setBrands(data));

    fetch('https://shoe-store-api-dei7.onrender.com/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const handleFilterChange = () => {
    onFilterChange({
      brand: selectedBrand,
      category: selectedCategory,
      minPrice: priceRange.min,
      maxPrice: priceRange.max
    });
  };

  const handleReset = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setPriceRange({ min: '', max: '' });
    onFilterChange({});
  };

  return (
    <div className="bg-gray-900/50 rounded-xl p-6 border border-white/5 sticky top-24">
      <h3 className="text-xl font-bold text-white mb-6">Filters</h3>

      {/* Brand Filter */}
      <div className="mb-6">
        <label className="text-gray-400 text-sm mb-2 block">Brand</label>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 border border-white/10 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Brands</option>
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="text-gray-400 text-sm mb-2 block">Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full bg-gray-800 text-white rounded-lg px-4 py-2 border border-white/10 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="text-gray-400 text-sm mb-2 block">Price Range</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
            className="w-1/2 bg-gray-800 text-white rounded-lg px-4 py-2 border border-white/10 focus:border-orange-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
            className="w-1/2 bg-gray-800 text-white rounded-lg px-4 py-2 border border-white/10 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleFilterChange}
          className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Apply
        </button>
        <button
          onClick={handleReset}
          className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}