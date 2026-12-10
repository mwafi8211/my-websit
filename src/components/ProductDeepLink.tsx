import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { useProducts } from '../hooks/useProducts';
import { productIdFromHash } from '../lib/productLink';

/**
 * Opens the product that a link points at (#/p/<id>) and keeps the modal in
 * sync with browser back/forward.
 */
export default function ProductDeepLink() {
  const { products } = useProducts();
  const setSelectedProduct = useStore(state => state.setSelectedProduct);
  const setActivePage = useStore(state => state.setActivePage);

  useEffect(() => {
    const apply = () => {
      const id = productIdFromHash();
      const state = useStore.getState();

      if (id === null) {
        if (state.selectedProduct) setSelectedProduct(null);
        return;
      }

      const product = products.find(p => p.id === id);
      if (!product) return;

      if (state.activePage !== 'products') setActivePage('products');
      if (state.selectedProduct?.id !== id) setSelectedProduct(product);
    };

    apply();
    window.addEventListener('hashchange', apply);
    window.addEventListener('popstate', apply);
    return () => {
      window.removeEventListener('hashchange', apply);
      window.removeEventListener('popstate', apply);
    };
  }, [products, setSelectedProduct, setActivePage]);

  return null;
}
