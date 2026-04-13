import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  CheckCircle,
  Info,
  Phone,
  Shield,
  ShoppingCart,
  Truck,
  Zap,
} from 'lucide-react';
import { BrandLogo, getBrandInfo } from '../components/BrandBadge';
import { SALES_PHONE_DISPLAY, SALES_PHONE_HREF } from '../config/contact';
import { apiUrl, resolveImageUrl } from '../config/api';

const HIDDEN_BRANDS = new Set(['homerun', 'home run', 'home-run']);

const ProductDetailsPremiumV2 = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(apiUrl(`products/${id}`));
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
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-transparent pt-24">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-mscoBlue border-t-transparent" />
        </div>
        <p className="mt-4 text-sm font-medium text-slate-600">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-transparent px-4 pt-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-500">
          <Info size={34} />
        </div>
        <h2 className="mt-6 text-3xl font-bold text-slate-950">
          {error || 'Product not found'}
        </h2>
        <p className="mt-3 max-w-md text-base leading-7 text-slate-700">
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
      ? resolveImageUrl(product.images[0])
      : '';

  const showBrand =
    product.brand && !HIDDEN_BRANDS.has(product.brand.toLowerCase().trim());
  const brandInfo = getBrandInfo(product.brand || '');

  return (
    <div className="bg-transparent pt-24">
      <section className="section-space pt-12">
        <div className="page-shell">
          <Link
            to="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-mscoBlue"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white">
              <ArrowLeft size={16} />
            </span>
            Back to Products Catalog
          </Link>

          <div className="surface-card overflow-hidden">
            <div className="grid gap-0 xl:grid-cols-[1.02fr_0.98fr]">
              <div className="relative border-b border-slate-100 bg-[linear-gradient(180deg,#f8fbff_0%,#edf4fa_100%)] p-8 sm:p-10 xl:border-b-0 xl:border-r">
                <div className="absolute inset-0 hero-grid opacity-25" />
                <div className="absolute -left-10 top-0 h-52 w-52 rounded-full bg-mscoBlue/10 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-mscoOrange/10 blur-3xl" />

                <div className="relative flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">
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

                <div className="relative mt-6 flex min-h-[380px] items-center justify-center rounded-[34px] border border-white/80 bg-white/90 p-8 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.3)]">
                  {primaryImage ? (
                    <img
                      src={primaryImage}
                      alt={product.name}
                      className="max-h-[440px] w-full object-contain drop-shadow-2xl"
                      onError={(event) => {
                        if (!event.currentTarget.dataset.hasError) {
                          event.currentTarget.dataset.hasError = 'true';
                          event.currentTarget.src =
                            'https://via.placeholder.com/600x400?text=No+Image';
                        }
                      }}
                    />
                  ) : (
                    <div className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-slate-300 bg-white text-slate-500">
                      <span className="text-2xl font-semibold">Image pending update</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: <Shield size={18} className="text-mscoGreen" />, label: 'Genuine product' },
                    { icon: <Truck size={18} className="text-mscoBlue" />, label: 'Bulk delivery support' },
                    { icon: <Zap size={18} className="text-mscoOrange" />, label: 'Project-ready sourcing' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[22px] border border-slate-200 bg-white/80 px-4 py-4 text-sm font-semibold text-slate-700"
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 sm:p-10 xl:p-12">
                {showBrand && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-mscoBlue">
                    <BrandLogo
                      brandKey={brandInfo.key}
                      size={18}
                      className="h-[18px] w-[18px] object-contain"
                    />
                    {product.brand}
                  </div>
                )}

                <h1 className="mt-5 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>

                {product.price && (
                  <div className="mt-8 rounded-[30px] border border-mscoBlue/10 bg-mscoBlue/5 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Wholesale Price
                    </p>
                    <div className="mt-3 flex items-end gap-2">
                      <span className="text-4xl font-bold text-mscoBlue">
                        Rs. {product.price.toLocaleString()}
                      </span>
                      <span className="pb-1 text-sm text-slate-600">/ unit</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      Taxes and shipping are calculated during final order
                      confirmation.
                    </p>
                  </div>
                )}

                <div className="mt-8 flex gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
                  {[
                    { key: 'description', label: 'Description' },
                    { key: 'features', label: 'Specifications' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold ${
                        activeTab === tab.key
                          ? 'bg-white text-mscoBlue shadow-sm'
                          : 'text-slate-600'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 min-h-[180px]">
                  {activeTab === 'description' ? (
                    <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-6">
                      <p className="text-base leading-8 text-slate-700">
                        {product.description ||
                          'No detailed description is available yet. Please contact sales for specific information.'}
                      </p>
                    </div>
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
                        <li className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-slate-600">
                          Standard specifications apply as per manufacturer
                          guidelines for the {product.category} category.
                        </li>
                      )}
                    </ul>
                  )}
                </div>

                <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.2)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Direct sales support
                  </p>
                  <p className="mt-3 text-base leading-7 text-slate-700">
                    Get stock confirmation, delivery timelines and quote support
                    from the MSCO sales team for this product.
                  </p>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Link
                      to="/contact-us"
                      className="btn-dark flex-1 justify-center rounded-[20px] py-4"
                    >
                      <ShoppingCart size={18} />
                      Request Quote / Order
                    </Link>
                    <a
                      href={SALES_PHONE_HREF}
                      className="btn-secondary flex-1 justify-center rounded-[20px] py-4"
                    >
                      <Phone size={18} />
                      Call {SALES_PHONE_DISPLAY}
                    </a>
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

export default ProductDetailsPremiumV2;
