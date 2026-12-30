import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './components/pages/DashboardPage';
import ProductPage from './components/pages/ProductPage';
import ProductDetailPage from './components/pages/ProductDetailPage';
import SettingsPage from './components/pages/SettingsPage';
import NotFoundPage from './components/pages/NotFoundPage';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from './services/productApi';

const VIEW_MODE_KEY = 'manajemen-produk:viewMode';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem(VIEW_MODE_KEY);
    return saved === 'list' ? 'list' : 'grid';
  });

  async function loadProducts() {
    setLoading(true);
    try {
      setProducts(await getProducts());
      setLoadError('');
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChangeViewMode(mode) {
    setViewMode(mode);
    localStorage.setItem(VIEW_MODE_KEY, mode);
  }

  async function saveProduct(data) {
    if (data.id === null) {
      const created = await createProduct({ name: data.name, price: data.price });
      setProducts((prev) => [...prev, created]);
    } else {
      const updated = await updateProduct(data);
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    }
  }

  async function removeProduct(id) {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <Routes>
      <Route path="/" element={<AppLayout productCount={products.length} />}>
        <Route
          index
          element={
            <DashboardPage
              products={products}
              loading={loading}
              loadError={loadError}
              viewMode={viewMode}
              onReload={loadProducts}
            />
          }
        />
        <Route
          path="products"
          element={
            <ProductPage
              products={products}
              loading={loading}
              loadError={loadError}
              viewMode={viewMode}
              onReload={loadProducts}
              onSave={saveProduct}
              onDelete={removeProduct}
            />
          }
        />
        <Route
          path="products/:id"
          element={
            <ProductDetailPage
              products={products}
              loading={loading}
              loadError={loadError}
              onReload={loadProducts}
              onSave={saveProduct}
              onDelete={removeProduct}
            />
          }
        />
        <Route
          path="settings"
          element={
            <SettingsPage viewMode={viewMode} onChangeViewMode={handleChangeViewMode} />
          }
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
