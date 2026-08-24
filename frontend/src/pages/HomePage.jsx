import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomePage() {
  const { customer, login } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  async function submit(event) { event.preventDefault(); try { await login(email); setMessage('Signed in. You can now place an order.'); } catch (error) { setMessage(error.message); } }
  return <main className="home page"><section className="hero"><p className="eyebrow">FAST FOOD, NO PHONE CALLS</p><h1>Good food finds<br /><em>you.</em></h1><p className="intro">Browse local kitchens, build your plate, and follow every bite from preparation to delivery.</p><Link className="primary-button" to="/restaurants">Explore restaurants <span>→</span></Link></section><section className="signin-panel"><div><p className="eyebrow">QUICK ACCESS</p><h2>{customer ? `Welcome back, ${customer.name}` : 'Ready when you are.'}</h2></div>{customer ? <Link className="primary-button" to="/order">Build an order</Link> : <form onSubmit={submit}><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required /><button className="primary-button">Sign in</button></form>}{message && <small>{message}</small>}</section></main>;
}
