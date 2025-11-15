import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getItem, updateItem } from '../api.js';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItem(id)
      .then(setItem)
      .catch((e) => setError(e.message));
  }, [id]);

  async function onSave(e) {
    e.preventDefault();
    try {
      const updated = await updateItem(id, { name: item.name, description: item.description || '' });
      setItem(updated);
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading...</p>;

  return (
    <form onSubmit={onSave} className="card">
      <h1>Item</h1>
      <label>
        Name
        <input value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} />
      </label>
      <label>
        Description
        <textarea value={item.description || ''} onChange={(e) => setItem({ ...item, description: e.target.value })} />
      </label>
      <button type="submit">Save</button>
    </form>
  );
}










