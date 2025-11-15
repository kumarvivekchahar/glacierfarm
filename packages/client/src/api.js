import { API_BASE, handleResponse } from '@app/shared/index.js';

export async function getItems() {
  return fetch(`${API_BASE}/items`).then(handleResponse);
}

export async function getItem(id) {
  return fetch(`${API_BASE}/items/${id}`).then(handleResponse);
}

export async function createItem(payload) {
  return fetch(`${API_BASE}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(handleResponse);
}

export async function updateItem(id, payload) {
  return fetch(`${API_BASE}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(handleResponse);
}

export async function deleteItem(id) {
  return fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' }).then(handleResponse);
}










