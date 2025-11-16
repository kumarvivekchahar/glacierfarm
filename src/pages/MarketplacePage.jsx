import React, { useState, useEffect } from 'react';

const MarketplacePage = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // In a real application, you would fetch the products from the API.
    setProducts([
      { _id: 1, name: 'Fresh Potatoes', price: 50, description: 'Direct from the farm, perfect for roasting.', image: 'https://via.placeholder.com/300' },
      { _id: 2, name: 'Organic Tomatoes', price: 70, description: 'Ripe, juicy, and full of flavor.', image: 'https://via.placeholder.com/300' },
      { _id: 3, name: 'Crisp Onions', price: 30, description: 'A kitchen staple for any recipe.', image: 'https://via.placeholder.com/300' },
      { _id: 4, name: 'Sweet Carrots', price: 40, description: 'Healthy and delicious, great for snacking.', image: 'https://via.placeholder.com/300' },
      { _id: 5, name: 'Green Lettuce', price: 60, description: 'Fresh and crispy, perfect for salads.', image: 'https://via.placeholder.com/300' },
      { _id: 6, name: 'Bell Peppers', price: 80, description: 'Colorful and sweet, a versatile ingredient.', image: 'https://via.placeholder.com/300' },
    ]);
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto p-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Marketplace</h1>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product._id} className="bg-white border rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <h2 className="text-2xl font-bold mt-2">{product.name}</h2>
                <p className="text-gray-700 mt-2">Price: ${product.price}</p>
                <p className="text-gray-600 mt-2">{product.description}</p>
                <button className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
