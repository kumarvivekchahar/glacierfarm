import React, { useState, useEffect } from 'react';

const OrderPage = () => {
  const [storageUnits, setStorageUnits] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    // In a real application, you would fetch the storage units from the API.
    setStorageUnits([
      { _id: 1, name: 'Small Unit', capacity: 500 },
      { _id: 2, name: 'Medium Unit', capacity: 1000 },
      { _id: 3, name: 'Large Unit', capacity: 2000 },
    ]);
  }, []);

  const handleOrder = () => {
    if (selectedUnit) {
      setShowConfirmation(true);
    } else {
      alert('Please select a storage unit.');
    }
  };

  const confirmOrder = () => {
    // In a real application, you would send the order to the backend.
    setShowConfirmation(false);
    alert('Order placed successfully!');
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Order a Storage Unit</h1>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="storage-unit">
            Select Storage Unit
          </label>
          <select
            id="storage-unit"
            className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value)}
          >
            <option value="">-- Choose a unit --</option>
            {storageUnits.map((unit) => (
              <option key={unit._id} value={unit._id}>
                {unit.name} - {unit.capacity}kg
              </option>
            ))}
          </select>
        </div>

        <button
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg"
          onClick={handleOrder}
        >
          Place Order
        </button>

        {/* Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Confirm Your Order</h2>
              <p>You have selected the {storageUnits.find(u => u._id === parseInt(selectedUnit))?.name}.</p>
              <div className="flex justify-end mt-6">
                <button
                  className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 rounded mr-2"
                  onClick={() => setShowConfirmation(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                  onClick={confirmOrder}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPage;
