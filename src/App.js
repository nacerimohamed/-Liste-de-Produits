import React from 'react';
import ProductList from './components/ProductList';
import './App.css'; // Fichier CSS global

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>✨ Liste des produits</h1>
        <p>Découvrez nos articles sélectionnés pour vous</p>
      </header>
      <main className="app-main">
        <ProductList />
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 - Tous droits réservés</p>
      </footer>
    </div>
  );
}

export default App;