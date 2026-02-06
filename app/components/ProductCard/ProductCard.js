import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ shoe }) {
  return (
    <Link href={`/product/${shoe.id}`}>
      <div className="group bg-gray-900/50 rounded-xl overflow-hidden border border-white/5 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
        {/* Image */}
        <div className="relative h-64 bg-gray-800 overflow-hidden">
          <img
            src={shoe.image}
            alt={shoe.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-orange-500 text-sm font-semibold mb-1">{shoe.brand}</p>
          <h3 className="text-white text-lg font-bold mb-2 group-hover:text-orange-500 transition">
            {shoe.name}
          </h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{shoe.description}</p>
          
          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {shoe.colors.slice(0, 3).map((color, i) => (
              <span key={i} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">
                {color}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-white">${shoe.price}</span>
          <Link href={`/product/${shoe.id}`}>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition">
              View Details
            </button>
          </Link>
        </div>
        </div>
      </div>
    </Link>
  );
}