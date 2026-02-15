import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './Components/Footer';

// Pages (Sirf wahi jo hum use kar rahe hain)
import Home from './pages/Home';
import NotFoundPage from './pages/NotFoundPage';

// Styles
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Header aur Footer hamesha rahenge */}
      <Header />
      
      <main className="main-content">
        <Routes>
          {/* Main Portfolio Page - Saari info isi ke andar hai */}
          <Route path="/" element={<Home />} />
          
          {/* 404 Page - Baaki kisi bhi link par ye dikhega */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;