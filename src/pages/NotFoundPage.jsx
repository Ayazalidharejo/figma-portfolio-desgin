import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <Link to="/">Go back to Home</Link>
    </main>
  );
}

export default NotFoundPage;
