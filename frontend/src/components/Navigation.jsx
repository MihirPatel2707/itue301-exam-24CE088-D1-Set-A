import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navigation() {
  const { customer, logout } = useAuth();
  return <header className="nav"><Link className="brand" to="/">QuickBite<span>.</span></Link><nav><Link to="/">Home</Link><Link to="/restaurants">Restaurants</Link><Link to="/order">Order</Link><Link to="/admin">Admin</Link></nav><div className="account">{customer ? <><span>{customer.email}</span><button onClick={logout}>Log out</button></> : <Link className="small-button" to="/">Sign in</Link>}</div></header>;
}
