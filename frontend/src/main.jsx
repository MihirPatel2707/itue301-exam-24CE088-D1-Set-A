import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import HomePage from './pages/HomePage.jsx';
import RestaurantsPage from './pages/RestaurantsPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import './styles.css';

const AdminPanel = lazy(() => import('./pages/AdminPanel.jsx'));
function App() { return <AuthProvider><Navigation /><Routes><Route path="/" element={<HomePage />} /><Route path="/restaurants" element={<RestaurantsPage />} /><Route element={<ProtectedRoute />}><Route path="/order" element={<OrderPage />} /></Route><Route path="/admin" element={<Suspense fallback={<main className="page"><p>Loading admin panel...</p></main>}><AdminPanel /></Suspense>} /></Routes></AuthProvider>; }
createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
