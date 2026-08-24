import { useNavigate } from 'react-router-dom';

export default function RestaurantCard({ _id, name, cuisine, rating, isOpen }) {
  const navigate = useNavigate();
  function startOrder() {
    navigate('/order', { state: { restaurantId: _id, restaurantName: name } });
  }
  return <article className="restaurant-card"><div className="card-top"><span className={`status ${isOpen ? 'open' : 'closed'}`}>{isOpen ? 'Open Now' : 'Closed'}</span><span className="rating">★ {rating}</span></div><h3>{name}</h3><p>{cuisine}</p><button disabled={!isOpen} onClick={startOrder}>{isOpen ? 'Start an order' : 'Unavailable'}</button></article>;
}
