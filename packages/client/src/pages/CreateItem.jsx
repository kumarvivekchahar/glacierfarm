import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createItem } from '../api.js';

export default function CreateItem() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await createItem({ name, description });
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card">
      <h1>Create Item</h1>
      {error && <p className="error">{error}</p>}
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <button type="submit">Create</button>
    </form>
  );
}










