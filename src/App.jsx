import React, { useState } from 'react';
import ContactForm from './components/ContactForm';
import AdminDashboard from './components/AdminDashboard';
import Loader from './components/Loader';
import { useLoader } from './context/LoaderContext';

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'admin'
  const { loading } = useLoader();

  return (
    <div className="app-root">
      <header className="topbar">
        <h1>Contact Support</h1>
        <nav>
          <button onClick={() => setView('home')} className={view === 'home' ? 'active' : ''}>Contact</button>
          <button onClick={() => setView('admin')} className={view === 'admin' ? 'active' : ''}>Admin</button>
        </nav>
      </header>

      <main className="main">
        {view === 'home' && <ContactForm />}
        {view === 'admin' && <AdminDashboard />}
      </main>

      {loading && <Loader />}
    </div>
  );
}
