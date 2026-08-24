import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function OrderPage() {
  const { token } = useAuth();
  const { state } = useLocation();
  const [form, setForm] = useState({ restaurantId: state?.restaurantId || '', restaurantName: state?.restaurantName || '', itemName: '', quantity: 1, deliveryAddress: '' });
  const [message, setMessage] = useState('');
  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) { event.preventDefault(); setMessage('Submitting...'); try { const response = await fetch('http://localhost:5000/api/v1/orders', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ restaurantId: form.restaurantId, items: [{ name: form.itemName, quantity: Number(form.quantity) }], totalAmount: Number(form.quantity) * 120, deliveryAddress: form.deliveryAddress }) }); const result = await response.json(); if (!response.ok) throw new Error(result.message); setMessage(`Order ${result.data._id} created with status: ${result.data.status}`); } catch (error) { setMessage(error.message); } }
  return <main className="page narrow"><p className="eyebrow">YOUR NEXT MEAL</p><h1>Build an order.</h1><form className="order-form" onSubmit={submit}><label>Selected restaurant<input name="restaurantName" value={form.restaurantName} onChange={update} placeholder="Choose a restaurant first" required /></label><label>Restaurant ID<input name="restaurantId" value={form.restaurantId} onChange={update} placeholder="Paste a restaurant ID" required /></label><label>Item name<input name="itemName" value={form.itemName} onChange={update} placeholder="What sounds good?" required /></label><label>Quantity<input name="quantity" type="number" min="1" value={form.quantity} onChange={update} required /></label><label>Delivery address<textarea name="deliveryAddress" value={form.deliveryAddress} onChange={update} required /></label><button className="primary-button">Place order</button>{message && <p className="notice">{message}</p>}</form></main>;
}
