import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit, Eye, EyeOff } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Bulk Edit States
  const [isBulkEditMode, setIsBulkEditMode] = useState(false);
  const [draftProducts, setDraftProducts] = useState([]);
  
  // Form States
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', category: '', image: '', imageFile: null });
  const [editingId, setEditingId] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', description: '', image: '', imageFile: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const pRes = await axios.get(`${API_URL}/products?all=true`);
      const cRes = await axios.get(`${API_URL}/categories`);
      setProducts(pRes.data);
      setCategories(cRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', productForm.name);
      formData.append('description', productForm.description);
      formData.append('price', productForm.price);
      formData.append('category', productForm.category || 'Uncategorized');
      
      // Append raw binary file if selected, otherwise fallback to URL string
      if (productForm.imageFile) {
        formData.append('imageFile', productForm.imageFile);
      } else if (productForm.image) {
        formData.append('image', productForm.image);
      }

      if (editingId) {
        await axios.put(`${API_URL}/products/${editingId}`, formData);
      } else {
        await axios.post(`${API_URL}/products`, formData);
      }
      
      setProductForm({ name: '', description: '', price: '', category: '', image: '', imageFile: null });
      setEditingId(null);
      fetchData();
    } catch (error) {
      alert(editingId ? 'Failed to update product' : 'Failed to add product');
    }
  };

  const handleEditClick = (p) => {
     setEditingId(p._id);
     setProductForm({
        name: p.name || '',
        description: p.description || '',
        price: p.price || '',
        category: p.category || '',
        image: p.images && p.images.length > 0 ? p.images[0] : '',
        imageFile: null
     });
     window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', categoryForm.name);
      formData.append('slug', categoryForm.slug);
      if (categoryForm.description) formData.append('description', categoryForm.description);
      if (categoryForm.imageFile) {
        formData.append('imageFile', categoryForm.imageFile);
      } else if (categoryForm.image) {
        formData.append('image', categoryForm.image);
      }

      await axios.post(`${API_URL}/categories`, formData);
      setCategoryForm({ name: '', slug: '', description: '', image: '', imageFile: null });
      fetchData();
    } catch (error) {
      alert('Failed to add category');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Delete this product?')) {
      await axios.delete(`${API_URL}/products/${id}`);
      fetchData();
    }
  };

  const saveBulkUpdates = async () => {
    const updates = [];
    draftProducts.forEach((draftP, i) => {
      const originalP = products[i];
      const changes = {};
      let hasChange = false;
      const fields = ['name', 'brand', 'category', 'price', 'stock', 'description', 'features'];
      fields.forEach(field => {
        if (draftP[field] !== originalP[field]) {
          changes[field] = draftP[field] !== undefined ? draftP[field] : '';
          hasChange = true;
        }
      });
      if (hasChange) {
        updates.push({ id: draftP._id, changes });
      }
    });

    if (updates.length > 0) {
      try {
        await axios.put(`${API_URL}/products/bulk-update`, { updates });
        fetchData(); // re-fetch to get newest canonical data
      } catch (error) {
        console.error('Failed to bulk update', error);
        alert('Failed to save bulk changes');
      }
    }
    setIsBulkEditMode(false);
  };

  const handleBulkChange = (index, field, value) => {
    const newDraft = [...draftProducts];
    newDraft[index] = { ...newDraft[index], [field]: value };
    setDraftProducts(newDraft);
  };

  const toggleVisibility = async (p) => {
    try {
      const updatedVisibility = p.isVisible === false ? true : false;
      await axios.put(`${API_URL}/products/${p._id}`, { isVisible: updatedVisibility });
      fetchData();
    } catch (error) {
      alert('Failed to update product visibility');
    }
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Delete this category?')) {
      await axios.delete(`${API_URL}/categories/${id}`);
      fetchData();
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-poppins font-bold text-mscoDark mb-10">Admin Dashboard (MVP)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Add Product Section */}
          <div className="bg-white p-6 rounded-lg shadow transition-all duration-300 relative">
            
            {editingId && (
              <div className="absolute top-0 right-0 bg-mscoBlue text-white text-xs font-bold px-3 pt-2 pb-1 rounded-bl-lg shadow-sm">
                 EDIT MODE ACTIVE
              </div>
            )}
            
            <h2 className="text-xl font-poppins font-semibold mb-6 flex items-center">
              <Plus className={`mr-2 ${editingId ? 'text-mscoBlue' : 'text-mscoGreen'}`} /> 
              {editingId ? 'Edit Product Details' : 'Add New Product'}
            </h2>
            <form onSubmit={handleProductSubmit} className="space-y-4 font-lato">
              <input type="text" placeholder="Product Name" required className="w-full border p-2 rounded"
                value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
              <textarea placeholder="Description" className="w-full border p-2 rounded"
                value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Price (₹)" required className="w-full border p-2 rounded"
                  value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} />
                <input type="text" placeholder="Category (e.g. LED Lights)" className="w-full border p-2 rounded"
                  value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} />
              </div>
              
              <div className="flex flex-col gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl">
                 <label className="text-sm font-semibold text-gray-700">Product Image Upload</label>
                 
                 <input 
                   type="file" 
                   accept="image/*" 
                   className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-mscoBlue file:text-white hover:file:bg-mscoDark hover:file:cursor-pointer transition-all"
                   onChange={e => setProductForm({...productForm, imageFile: e.target.files[0]})} 
                 />
                 
                 <div className="flex items-center gap-4 my-1">
                   <div className="flex-1 h-px bg-gray-200"></div>
                   <span className="text-xs font-bold text-gray-400">OR PROVIDE URL</span>
                   <div className="flex-1 h-px bg-gray-200"></div>
                 </div>
                 
                 <input type="text" placeholder="Image URL (e.g. /MahendraSales/images/item.jpg)" className="w-full border p-2 rounded text-sm"
                   value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} />
              </div>

              <button type="submit" className="bg-mscoBlue text-white px-4 py-3 rounded-xl w-full font-bold shadow-md hover:bg-mscoDark transition-colors">
                 {editingId ? 'Update Product Details' : 'Save Product to Database'}
              </button>
              
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setProductForm({ name: '', description: '', price: '', category: '', image: '', imageFile: null }); }} className="bg-gray-200 text-gray-700 px-4 py-3 rounded-xl w-full font-bold shadow-sm hover:bg-gray-300 transition-colors mt-2">
                   Cancel Edit
                </button>
              )}
            </form>
          </div>

          {/* Add Category Section */}
          <div className="bg-white p-6 rounded-lg shadow h-fit">
            <h2 className="text-xl font-poppins font-semibold mb-6 flex items-center">
              <Plus className="mr-2 text-mscoGreen" /> Add New Category
            </h2>
            <form onSubmit={handleCategorySubmit} className="space-y-4 font-lato">
              <input type="text" placeholder="Category Name (e.g. Generators)" required className="w-full border p-2 rounded"
                value={categoryForm.name} onChange={e => setCategoryForm({...categoryForm, name: e.target.value})} />
              <input type="text" placeholder="URL Slug (e.g. generators)" required className="w-full border p-2 rounded"
                value={categoryForm.slug} onChange={e => setCategoryForm({...categoryForm, slug: e.target.value})} />
              
              <textarea placeholder="Category Description (Optional)" className="w-full border p-2 rounded min-h-[80px]"
                value={categoryForm.description} onChange={e => setCategoryForm({...categoryForm, description: e.target.value})} />
              
              <div className="flex flex-col gap-2 p-3 bg-slate-50 border border-slate-100 rounded-lg">
                 <label className="text-sm font-semibold text-gray-700">Category Cover Image</label>
                 <input 
                   type="file" 
                   accept="image/*" 
                   className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-mscoGreen file:text-white hover:file:bg-emerald-700 hover:file:cursor-pointer transition-all"
                   onChange={e => setCategoryForm({...categoryForm, imageFile: e.target.files[0]})} 
                 />

                 <div className="flex items-center gap-4 my-1">
                   <div className="flex-1 h-px bg-gray-200"></div>
                   <span className="text-xs font-bold text-gray-400">OR PROVIDE URL</span>
                   <div className="flex-1 h-px bg-gray-200"></div>
                 </div>
                 
                 <input type="text" placeholder="Image URL (e.g. /MahendraSales/images/cat.jpg)" className="w-full border p-2 rounded text-sm"
                   value={categoryForm.image} onChange={e => setCategoryForm({...categoryForm, image: e.target.value})} />
              </div>

              <button type="submit" className="bg-mscoGreen text-white px-4 py-3 shadow-md hover:bg-emerald-700 rounded-xl w-full font-bold transition-colors">Save Category to Database</button>
            </form>
          </div>

        </div>

        {/* Existing Products List */}
        <div className="mt-12 bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-poppins font-semibold">Manage Products ({products.length})</h2>
            <div>
              {isBulkEditMode ? (
                <div className="flex space-x-3">
                  <button onClick={() => setIsBulkEditMode(false)} className="text-gray-600 border border-gray-300 px-4 py-2 rounded-lg font-bold hover:bg-gray-50 transition">
                    Cancel
                  </button>
                  <button onClick={saveBulkUpdates} className="bg-mscoGreen text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-emerald-700 transition">
                    Save Bulk Changes
                  </button>
                </div>
              ) : (
                <button onClick={() => { setDraftProducts([...products]); setIsBulkEditMode(true); }} className="bg-mscoBlue text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-mscoDark transition">
                  Enable Bulk Edit
                </button>
              )}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left font-lato text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(isBulkEditMode ? draftProducts : products).map((p, idx) => (
                  <tr key={p._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">
                      {isBulkEditMode ? (
                        <input type="text" className="border w-full p-1 rounded" value={p.name || ''} onChange={e => handleBulkChange(idx, 'name', e.target.value)} />
                      ) : (
                        <span>{p.name} {p.isVisible === false && <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">Hidden</span>}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isBulkEditMode ? (
                        <input type="text" className="border w-full p-1 rounded" value={p.category || ''} onChange={e => handleBulkChange(idx, 'category', e.target.value)} />
                      ) : (
                        <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">{p.category}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isBulkEditMode ? (
                        <input type="text" className="border w-32 p-1 rounded" value={p.brand || ''} onChange={e => handleBulkChange(idx, 'brand', e.target.value)} />
                      ) : (
                        <span>{p.brand || '-'}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isBulkEditMode ? (
                        <input type="number" className="border w-24 p-1 rounded" value={p.price || ''} onChange={e => handleBulkChange(idx, 'price', e.target.value)} />
                      ) : (
                        <span>₹{p.price}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isBulkEditMode ? (
                        <input type="number" className="border w-24 p-1 rounded" value={p.stock || ''} onChange={e => handleBulkChange(idx, 'stock', e.target.value)} />
                      ) : (
                        <span>{p.stock || 0}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 flex space-x-3 items-center mt-1">
                      {!isBulkEditMode && (
                        <>
                          <button onClick={() => toggleVisibility(p)} title={p.isVisible === false ? "Show Product" : "Hide Product"} className="text-gray-500 hover:text-gray-700">
                            {p.isVisible === false ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                          <button onClick={() => handleEditClick(p)} className="text-blue-500 hover:text-blue-700"><Edit size={18} /></button>
                          <button onClick={() => deleteProduct(p._id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {products.length === 0 && <tr><td colSpan="6" className="text-center py-4 text-gray-500">No products found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {/* Categories List */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-poppins font-semibold mb-6">Manage Categories ({categories.length})</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left font-lato">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(c => (
                  <tr key={c._id} className="border-b">
                    <td className="px-4 py-3 font-semibold">{c.name}</td>
                    <td className="px-4 py-3 text-gray-600">{c.slug}</td>
                    <td className="px-4 py-3">
                      {c.image ? <img src={c.image} alt={c.name} className="w-10 h-10 object-cover rounded-md" /> : <span className="text-xs text-gray-400">None</span>}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => deleteCategory(c._id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && <tr><td colSpan="4" className="text-center py-4 text-gray-500">No categories found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
