// Shared utilities for server and client (plain JS, ESM)

export const API_BASE =
  (typeof process !== 'undefined' && process.env && process.env.API_BASE) ||
  'http://localhost:3000/api';

export function formatDate(date) {
  const d = date instanceof Date ? date : new Date(date);
  return d.toISOString();
}

export function handleResponse(res) {
  if (!res.ok) {
    return res.json().catch(() => {
      throw new Error(`Request failed with status ${res.status}`);
    }).then((err) => {
      throw new Error(err && err.message ? err.message : `Request failed with status ${res.status}`);
    });
  }
  return res.json();
}

export function validateItemPayload(payload) {
  if (!payload || typeof payload !== 'object') return 'Invalid payload';
  const { name, description } = payload;
  if (!name || typeof name !== 'string') return 'name is required';
  if (description != null && typeof description !== 'string') return 'description must be a string';
  return null;
}










