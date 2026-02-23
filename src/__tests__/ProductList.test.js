import { render, screen } from '@testing-library/react';
import ProductList from '../components/ProductList';
import * as api from '../services/api';

jest.mock('../services/api');

describe('ProductList Component', () => {

  test('affiche le message de chargement', () => {
    api.fetchProducts.mockResolvedValueOnce([]);
    render(<ProductList />);
    expect(screen.getByText(/chargement/i)).toBeInTheDocument();
  });

  test('affiche la liste des produits après chargement', async () => {
    api.fetchProducts.mockResolvedValueOnce([
      { id: 1, title: 'Produit A' },
      { id: 2, title: 'Produit B' }
    ]);

    render(<ProductList />);

    expect(await screen.findByText('Produit A')).toBeInTheDocument();
    expect(await screen.findByText('Produit B')).toBeInTheDocument();
    expect(screen.getAllByRole('heading')).toHaveLength(2);
  });

  test('affiche un message d’erreur en cas d’échec API', async () => {
    api.fetchProducts.mockRejectedValueOnce(
      new Error('API indisponible')
    );

    render(<ProductList />);

    expect(await screen.findByText(/API indisponible/i)).toBeInTheDocument();
  });

});
