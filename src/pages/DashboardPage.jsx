import React, { useState, useEffect } from 'react';
import api from '../api';

const DashboardPage = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [temperature, setTemperature] = useState(4); // Placeholder temperature

  useEffect(() => {
    // Hardcoded user ID for now
    const userId = '60d0fe4f5311236168a109ca';

    const fetchOrders = async () => {
      const allOrders = await api.get('orders');
      const userOrders = allOrders.filter(order => order.user === userId);
      setOrders(userOrders);
    };

    const fetchProducts = async () => {
      const allProducts = await api.get('products');
      const userProducts = allProducts.filter(product => product.seller === userId);
      setProducts(userProducts);
    };

    fetchOrders();
    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="mt-4">
        <h2 className="text-2xl font-bold">Temperature Monitoring</h2>
        <div className="text-4xl font-bold text-blue-500">{temperature}°C</div>
        {temperature > 10 && <div className="text-red-500">Warning: Temperature is too high!</div>}
      </div>
      <div className="mt-4">
        <h2 className="text-2xl font-bold">My Orders</h2>
        <ul className="mt-2">
          {orders.map((order) => (
            <li key={order._id} className="border-b py-2">
              Order #{order._id} - {order.storageUnit?.name} - Status: {order.status}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <h2 className="text-2xl font-bold">My Products</h2>
        <ul className="mt-2">
          {products.map((product) => (
            <li key={product._id} className="border-b py-2">
              {product.name} - Price: ${product.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DashboardPage;
