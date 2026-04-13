import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  CheckCircle,
  Info,
  Shield,
  ShoppingCart,
  Truck,
  Zap,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductDetailsPremium = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-slate-50 pt-24">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-mscoBlue border-t-transparent" />
        </div>
        <p className="mt-4 text-sm font-medium text-slate-500">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-slate-50 px-4 pt-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-500">
          <Info size={34} />
        </div>
        <h2 className="mt-6 text-3xl font-bold text-slate-950">
          {error || 'Product not found'}
        </h2>
        <p className="mt-3 max-w-md text-base leading-7 text-slate-600">
          The requested product might have been removed or is temporarily
          unavailable.
        </p>
        <Link to="/products" className="btn-dark mt-8">
          <ArrowLeft size={16} />
          Return to Catalog
        </Link>
      </div>
    );
  }

  const primaryImage =
    product.images && product.images.length > 0
      ? product.images[0].startsWith('http')
        ? product.images[0]
        : `http://localhost:5000${product.images[0]}`
      : '';

  return (
    <div className="bg-slate-50 pt-24">
      <section className="section-space pt-12">
        <div className="page-shell">
          <Link
            to="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-mscoBlue"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white">
              <ArrowLeft size={16} />
            </span>
            Back to Products Catalog
          </Link>

          <div className="surface-card overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1fr_1.05fr]">
              <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 p-8 sm:p-12">
                <div className="absolute inset-0 hero-grid opacity-25" />
                <div className="absolute left-6 top-6 z-10 flex flex-col gap-3">
                  <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {product.category}
                  </span>
                  {product.stock > 0 ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                      <CheckCircle size={14} />
                      In Stock
                    </span>
                  ) : (
                    <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
                      Out of Stock
                    </span>
                  )}
                </div>

                {primaryImage ? (
                  <img
                    src={primaryImage}
                    alt={product.name}
                    className="relative z-10 max-h-[440px] w-full object-contain drop-shadow-2xl"
                    onError={(event) => {
                      if (!event.currentTarget.dataset.hasError) {
                        event.currentTarget.dataset.hasError = 'true';
                        event.currentTarget.src =
                          'https://via.placeholder.com/600x400?text=No+Image';
                      }
                    }}
                  />
                ) : (
                  <div className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-slate-300 bg-white text-slate-400">
                    <span className="text-4xl">Image pending update</span>
                  </div>
                )}
              </div>

              <div className="p-8 sm:p-10 lg:p-12">
                <h1 className="text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>

                {product.price && (
                  <div className="mt-8 rounded-[28px] border border-mscoBlue/10 bg-mscoBlue/5 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Wholesale Price
                    </p>
                    <div className="mt-3 flex items-end gap-2">
                      <span className="text-4xl font-bold text-mscoBlue">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <span className="pb-1 text-sm text-slate-500">/ unit</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">
                      Taxes and shipping are calculated during final order
                      confirmation.
                    </p>
                  </div>
                )}

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-3">
                      <Shield className="text-mscoGreen" size={18} />
                      <span className="text-sm font-semibold text-slate-700">
                        Genuine original product
                      </span>
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
                    <div className="flex items-center gap-3">
                      <Truck className="text-mscoBlue" size={18} />
                      <span className="text-sm font-semibold text-slate-700">
                        Bulk delivery available
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('description')}
                      className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold ${
                        activeTab === 'description'
                          ? 'bg-white text-mscoBlue shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      Description
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('features')}
                      className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold ${
                        activeTab === 'features'
                          ? 'bg-white text-mscoBlue shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      Specifications
                    </button>
                  </div>

                  <div className="mt-6 min-h-[180px]">
                    {activeTab === 'description' ? (
                      <p className="text-base leading-8 text-slate-600">
                        {product.description ||
                          'No detailed description is available yet. Please contact sales for specific information.'}
                      </p>
                    ) : (
                      <ul className="space-y-3">
                        {product.features && product.features.length > 0 ? (
                          product.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-3 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-slate-700"
                            >
                              <Zap className="mt-1 text-mscoOrange" size={18} />
                              <span className="text-base leading-7">{feature}</span>
                            </li>
                          ))
                        ) : (
                          <li className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-slate-500">
                            Standard specifications apply as per manufacturer
                            guidelines for the {product.category} category.
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row">
                  <Link
                    to="/contact-us"
                    className="btn-dark flex-1 justify-center rounded-2xl py-4"
                  >
                    <ShoppingCart size={18} />
                    Request Quote / Order
                  </Link>
                  <div className="flex-1 rounded-[24px] border border-slate-200 bg-white px-6 py-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Direct Sales Inquiry
                    </p>
                    <p className="mt-2 text-lg font-semibold text-mscoBlue">
                      Call +91 9876543210
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsPremium;
