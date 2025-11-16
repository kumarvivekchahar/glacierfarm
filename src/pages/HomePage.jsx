import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('https://via.placeholder.com/1920x1080')" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-5xl font-bold">Portable Cold Storage Solutions</h1>
          <p className="mt-4 text-xl">Keep your produce fresh, from farm to market.</p>
          <Link to="/order" className="mt-8 px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">
            Order Now
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center">Our Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="p-8 text-center bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold">Order Online</h3>
              <p className="mt-4">Easily order cold storage units of various sizes to fit your needs.</p>
            </div>
            <div className="p-8 text-center bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold">Sell Your Crops</h3>
              <p className="mt-4">Connect with verified buyers and sell your produce directly through our marketplace.</p>
            </div>
            <div className="p-8 text-center bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold">Real-Time Monitoring</h3>
              <p className="mt-4">Get real-time temperature alerts and monitor your storage units from anywhere.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
