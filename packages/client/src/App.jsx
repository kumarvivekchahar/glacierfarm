import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ItemsList from './pages/ItemsList.jsx';
import CreateItem from './pages/CreateItem.jsx';
import ItemDetail from './pages/ItemDetail.jsx';

export default function App() {
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Items</Link>
        <Link to="/create">Create</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ItemsList />} />
        <Route path="/create" element={<CreateItem />} />
        <Route path="/items/:id" element={<ItemDetail />} />
      </Routes>
    </div>
  );
}










