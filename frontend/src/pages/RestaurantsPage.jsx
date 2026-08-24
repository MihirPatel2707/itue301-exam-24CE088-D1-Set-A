import { useEffect, useState } from 'react';
import RestaurantCard from '../components/RestaurantCard.jsx';

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  useEffect(() => { fetch('http://localhost:5000/api/v1/restaurants').then(response => { if (!response.ok) throw new Error('Could not load restaurants'); return response.json(); }).then(result => { setRestaurants(result.data); setLoading(false); }).catch(requestError => { setError(requestError.message); setLoading(false); }); }, []);
  const filtered = restaurants.filter(item => `${item.name} ${item.cuisine}`.toLowerCase().includes(search.toLowerCase()));
  return <main className="page"><div className="page-heading"><div><p className="eyebrow">THE NEIGHBORHOOD MENU</p><h1>Find your next favorite.</h1></div><input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or cuisine" /></div>{loading && <p className="notice">Loading restaurants...</p>}{error && <p className="notice error">{error}</p>}{!loading && !error && <div className="restaurant-grid">{filtered.map(item => <RestaurantCard key={item._id} {...item} />)}</div>}</main>;
}
