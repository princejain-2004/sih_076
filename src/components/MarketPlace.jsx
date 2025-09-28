import React, { useState } from 'react';
import { ShoppingCart, TrendingUp, MapPin, Phone, Star, Filter, Search } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  nameLocal: string;
  seller: string;
  location: string;
  price: number;
  unit: string;
  quantity: string;
  quality: 'Premium' | 'Good' | 'Standard';
  rating: number;
  reviews: number;
  image: string;
  harvestDate: string;
  description: string;
  contact: string;
}

interface MarketStats {
  todayPrice: number;
  weekChange: number;
  demand: 'High' | 'Medium' | 'Low';
}

const MarketPlace: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('price_low');

  const products: Product[] = [
    {
      id: '1',
      name: 'Basmati Rice',
      nameLocal: 'ബാസ്മതി അരി',
      seller: 'Ravi Kumar',
      location: 'Palakkad, Kerala',
      price: 45,
      unit: 'kg',
      quantity: '500 kg available',
      quality: 'Premium',
      rating: 4.8,
      reviews: 124,
      image: '🌾',
      harvestDate: '2024-01-15',
      description: 'Premium quality basmati rice, freshly harvested',
      contact: '+91 9876543210'
    },
    {
      id: '2',
      name: 'Fresh Coconuts',
      nameLocal: 'പുതിയ തേങ്ങ',
      seller: 'Lakshmi Menon',
      location: 'Ernakulam, Kerala',
      price: 25,
      unit: 'piece',
      quantity: '200 pieces available',
      quality: 'Good',
      rating: 4.5,
      reviews: 89,
      image: '🥥',
      harvestDate: '2024-01-20',
      description: 'Fresh tender coconuts directly from farm',
      contact: '+91 9876543211'
    },
    {
      id: '3',
      name: 'Black Pepper',
      nameLocal: 'കുരുമുളക്',
      seller: 'Suresh Patel',
      location: 'Idukki, Kerala',
      price: 550,
      unit: 'kg',
      quantity: '25 kg available',
      quality: 'Premium',
      rating: 4.9,
      reviews: 67,
      image: '🌶️',
      harvestDate: '2024-01-10',
      description: 'Organic black pepper, sun-dried naturally',
      contact: '+91 9876543212'
    },
    {
      id: '4',
      name: 'Banana',
      nameLocal: 'വാഴപ്പഴം',
      seller: 'Arun Krishnan',
      location: 'Thrissur, Kerala',
      price: 35,
      unit: 'dozen',
      quantity: '100 dozens available',
      quality: 'Good',
      rating: 4.3,
      reviews: 156,
      image: '🍌',
      harvestDate: '2024-01-22',
      description: 'Fresh ripe bananas, perfect for retail',
      contact: '+91 9876543213'
    }
  ];

  const marketStats: Record<string, MarketStats> = {
    'rice': { todayPrice: 42, weekChange: 5.2, demand: 'High' },
    'coconut': { todayPrice: 23, weekChange: -2.1, demand: 'Medium' },
    'pepper': { todayPrice: 520, weekChange: 12.5, demand: 'High' },
    'banana': { todayPrice: 32, weekChange: 1.8, demand: 'Medium' }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Premium': return 'bg-green-100 text-green-800';
      case 'Good': return 'bg-blue-100 text-blue-800';
      case 'Standard': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesFilter = selectedFilter === 'all' || product.name.toLowerCase().includes(selectedFilter);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.nameLocal.includes(searchQuery) ||
                         product.seller.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price_low': return a.price - b.price;
      case 'price_high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return new Date(b.harvestDate).getTime() - new Date(a.harvestDate).getTime();
      default: return 0;
    }
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <ShoppingCart className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-semibold text-gray-900">Marketplace</h3>
          <span className="text-sm text-gray-500">Buy & Sell Directly</span>
        </div>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          Sell Your Crop
        </button>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {Object.entries(marketStats).map(([crop, stats]) => (
          <div key={crop} className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-medium text-gray-700 capitalize">{crop}</h4>
              <TrendingUp className={`w-4 h-4 ${stats.weekChange > 0 ? 'text-green-600' : 'text-red-600'}`} />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-gray-900">₹{stats.todayPrice}</span>
              <span className={`text-xs font-medium ${stats.weekChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stats.weekChange > 0 ? '+' : ''}{stats.weekChange}%
              </span>
            </div>
            <div className={`text-xs font-medium mt-1 ${getDemandColor(stats.demand)}`}>
              {stats.demand} Demand
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search products or sellers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex space-x-2">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            <option value="rice">Rice</option>
            <option value="coconut">Coconut</option>
            <option value="pepper">Spices</option>
            <option value="banana">Fruits</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedProducts.map((product) => (
          <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="text-4xl">{product.image}</div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getQualityColor(product.quality)}`}>
                {product.quality}
              </span>
            </div>

            <div className="mb-3">
              <h4 className="font-semibold text-gray-900">{product.name}</h4>
              <p className="text-sm text-gray-600">{product.nameLocal}</p>
            </div>

            <div className="flex items-center space-x-1 mb-2">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-gray-900">{product.rating}</span>
              <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
            </div>

            <div className="mb-3">
              <div className="flex items-center space-x-1 mb-1">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{product.location}</span>
              </div>
              <p className="text-sm text-gray-600">Sold by: {product.seller}</p>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-green-600">
                  ₹{product.price}/{product.unit}
                </span>
                <span className="text-sm text-gray-500">{product.quantity}</span>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-3">{product.description}</p>

            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-1">
                <ShoppingCart size={16} />
                <span>Buy Now</span>
              </button>
              <button className="px-3 py-2 border border-green-600 text-green-600 text-sm font-medium rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center">
                <Phone size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {sortedProducts.length === 0 && (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">🔍</div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">No products found</h4>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default MarketPlace;