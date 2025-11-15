import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getItems, deleteItem } from '../api.js';
import { formatDate } from '@app/shared/index.js';

export default function ItemsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getItems()
      .then((data) => setItems(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function onDelete(id) {
    await deleteItem(id);
    setItems((prev) => prev.filter((i) => i._id !== id));
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>Items</h1>
      {items.length === 0 ? <p>No items</p> : (
        <ul className="list">
          {items.map((i) => (
            <li key={i._id} className="card">
              <div className="row">
                <strong>{i.name}</strong>
                <span>{formatDate(i.createdAt)}</span>
              </div>
              <p>{i.description}</p>
              <div className="row">
                <Link to={`/items/${i._id}`}>View</Link>
                <button onClick={() => onDelete(i._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}










