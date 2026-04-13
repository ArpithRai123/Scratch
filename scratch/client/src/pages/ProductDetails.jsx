import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle, Shield, Truck, Zap, ShoppingCart, Info } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProductDetails = () => {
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
      <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 pt-16">
        <div className="relative w-20 h-20">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-mscoGreen rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="mt-4 text-gray-500 font-poppins animate-pulse flex items-center">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 pt-16 text-center px-4">
        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100">
          <Info size={40} />
        </div>
        <h2 className="text-3xl font-poppins font-bold text-gray-800 mb-2">{error || 'Product not found'}</h2>
        <p className="text-gray-500 font-lato max-w-md mb-8">The requested product might have been removed or is temporarily unavailable.</p>
        <Link to="/products" className="bg-mscoBlue text-white hover:bg-[#003a6e] font-poppins py-3 px-8 rounded-full transition-colors flex items-center shadow-lg">
          <ArrowLeft size={18} className="mr-2" /> Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back Link */}
        <div className="mb-8">
          <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-mscoBlue transition-colors font-poppins text-sm group">
            <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center mr-3 group-hover:border-mscoBlue group-hover:bg-blue-50 transition-all">
              <ArrowLeft size={16} />
            </div>
            Back to Products Catalog
          </Link>
        </div>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Gallery Section */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 lg:p-16 flex flex-col items-center justify-center relative inner-shadow h-full min-h-[400px]">
              
              {/* Product Badges */}
              <div className="absolute top-8 left-8 flex flex-col gap-3 z-10">
                <span className="bg-white/90 backdrop-blur shadow text-mscoBlue font-poppins font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl">
                  {product.category}
                </span>
                {product.stock > 0 ? (
                  <span className="bg-mscoGreen/10 border border-mscoGreen/20 text-mscoGreen font-poppins font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl flex items-center backdrop-blur">
                    <CheckCircle size={14} className="mr-1.5" /> In Stock
                  </span>
                ) : (
                  <span className="bg-red-500/10 border border-red-500/20 text-red-600 font-poppins font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl backdrop-blur">
                    Out of Stock
                  </span>
                )}
              </div>

              {product.images && product.images.length > 0 ? (
                <div className="relative group w-full h-full flex items-center justify-center">
                  <img 
                    src={`http://localhost:5000${product.images[0]}`} 
                    alt={product.name}
                    className="max-w-full max-h-[500px] object-contain drop-shadow-2xl mix-blend-multiply transform transition-transform duration-700 hover:scale-[1.02]"
                    onError={(e) => { 
                      if (!e.target.dataset.hasError) {
                          e.target.dataset.hasError = 'true';
                          e.target.src = 'https://via.placeholder.com/600x400?text=No+Image';
                      }
                    }}
                  />
                  {/* Subtle highlight effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] pointer-events-none"></div>
                </div>
              ) : (
                <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-gray-400">
                  <span className="text-4xl mb-4">📸</span>
                  <span className="font-poppins">Image pending update</span>
                </div>
              )}
            </div>

            {/* Product Info Section */}
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col relative bg-white">
              
              <div className="flex-grow">
                <div className="mb-6">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-poppins font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
                    {product.name}
                  </h1>
                </div>
                
                {product.price && (
                  <div className="mb-8 p-6 bg-gradient-to-r from-blue-50/50 to-transparent border-l-4 border-mscoBlue rounded-r-2xl">
                    <span className="text-sm text-gray-500 font-poppins uppercase tracking-widest block mb-1">Wholesale Price</span>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-poppins font-bold text-mscoBlue">₹{product.price.toLocaleString()}</span>
                      <span className="text-gray-500 font-lato mb-1">/ unit</span>
                    </div>
                    <p className="text-xs text-gray-400 font-lato mt-2">*Taxes and shipping calculated at checkout.</p>
                  </div>
                )}
                
                {/* Dynamic Value Props */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <Shield className="text-mscoGreen mr-3" size={20} />
                    <span className="font-poppins text-sm text-gray-700 font-semibold">Genuine Original</span>
                  </div>
                  <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <Truck className="text-mscoBlue mr-3" size={20} />
                    <span className="font-poppins text-sm text-gray-700 font-semibold">Bulk Delivery Available</span>
                  </div>
                </div>

                {/* Tabbed Content Area */}
                <div className="mb-8">
                  <div className="flex border-b border-gray-200 gap-8 mb-6 relative">
                    {/* Active tab indicator */}
                    <div 
                      className="absolute bottom-[-1px] h-0.5 bg-mscoBlue transition-all duration-300"
                      style={{ 
                        left: activeTab === 'description' ? '0' : '50%', 
                        width: '50%'
                      }}
                    ></div>
                    
                    <button 
                      className={`pb-4 w-1/2 text-center font-poppins font-semibold transition-colors ${activeTab === 'description' ? 'text-mscoBlue' : 'text-gray-400 hover:text-gray-600'}`}
                      onClick={() => setActiveTab('description')}
                    >
                      Description
                    </button>
                    <button 
                      className={`pb-4 w-1/2 text-center font-poppins font-semibold transition-colors ${activeTab === 'features' ? 'text-mscoBlue' : 'text-gray-400 hover:text-gray-600'}`}
                      onClick={() => setActiveTab('features')}
                    >
                      Specifications
                    </button>
                  </div>

                  <div className="min-h-[120px]">
                    {activeTab === 'description' ? (
                      <p className="text-gray-600 font-lato leading-relaxed text-lg">
                        {product.description || 'No detailed description available for this product yet. Please contact sales for specific information.'}
                      </p>
                    ) : (
                      <ul className="space-y-3">
                        {product.features && product.features.length > 0 ? (
                          product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 font-lato text-base bg-gray-50 p-3 rounded-lg border border-gray-100">
                              <Zap className="text-amber-500 mr-3 mt-0.5 flex-shrink-0" size={18} />
                              <span>{feature}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-gray-500 font-lato italic p-4 bg-gray-50 rounded-lg">Standard specifications apply as per the manufacturer's guidelines for the {product.category} category.</li>
                        )}
                      </ul>
                    )}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-100">
                <Link 
                  to="/contact-us" 
                  className="flex-1 bg-gradient-to-r from-mscoDark to-gray-800 hover:from-black hover:to-black text-white font-poppins font-bold py-4 px-8 rounded-xl text-center transition-all duration-300 shadow-xl shadow-gray-900/20 flex items-center justify-center transform hover:-translate-y-1"
                >
                  <ShoppingCart className="mr-2" size={20} /> Request Quote / Order
                </Link>
                <div className="flex-1 bg-white border-2 border-mscoBlue text-mscoBlue font-poppins font-bold py-4 px-8 rounded-xl flex flex-col items-center justify-center text-center">
                  <span className="text-xs uppercase tracking-wider text-gray-500 mb-1">Direct Sales Inquiry</span>
                  <div className="flex items-center">
                    Call +91 9876543210
                  </div>
                </div>
              </div>
              
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
