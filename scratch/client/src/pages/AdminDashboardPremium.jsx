import { useEffect, useState } from 'react';
import axios from 'axios';
import { Edit, Eye, EyeOff, Plus, Save, Trash2, X } from 'lucide-react';
import { API_URL } from '../config/api';

const emptyProductForm = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: '',
  imageFile: null,
};

const emptyCategoryForm = {
  name: '',
  slug: '',
  description: '',
  image: '',
  imageFile: null,
};

const AdminDashboardPremium = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isBulkEditMode, setIsBulkEditMode] = useState(false);
  const [draftProducts, setDraftProducts] = useState([]);
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [categoryForm, setCategoryForm] = useState(emptyCategoryForm);
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        axios.get(`${API_URL}/products?all=true`),
        axios.get(`${API_URL}/categories`),
      ]);
      setProducts(productsResponse.data);
      setCategories(categoriesResponse.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, []);

  const handleProductSubmit = async (event) => {
    event.preventDefault();

    try {
      const formData = new FormData();
      formData.append('name', productForm.name);
      formData.append('description', productForm.description);
      formData.append('price', productForm.price);
      formData.append('category', productForm.category || 'Uncategorized');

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

      setProductForm(emptyProductForm);
      setEditingId(null);
      fetchData();
    } catch {
      alert(editingId ? 'Failed to update product' : 'Failed to add product');
    }
  };

  const handleCategorySubmit = async (event) => {
    event.preventDefault();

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
      setCategoryForm(emptyCategoryForm);
      fetchData();
    } catch {
      alert('Failed to add category');
    }
  };

  const handleEditClick = (product) => {
    setEditingId(product._id);
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      category: product.category || '',
      image: product.images && product.images.length > 0 ? product.images[0] : '',
      imageFile: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Delete this product?')) {
      await axios.delete(`${API_URL}/products/${id}`);
      fetchData();
    }
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Delete this category?')) {
      await axios.delete(`${API_URL}/categories/${id}`);
      fetchData();
    }
  };

  const saveBulkUpdates = async () => {
    const updates = [];

    draftProducts.forEach((draftProduct, index) => {
      const original = products[index];
      const changes = {};
      let hasChange = false;

      ['name', 'brand', 'category', 'price', 'stock', 'description', 'features'].forEach(
        (field) => {
          if (draftProduct[field] !== original[field]) {
            changes[field] = draftProduct[field] !== undefined ? draftProduct[field] : '';
            hasChange = true;
          }
        }
      );

      if (hasChange) {
        updates.push({ id: draftProduct._id, changes });
      }
    });

    if (updates.length > 0) {
      try {
        await axios.put(`${API_URL}/products/bulk-update`, { updates });
        fetchData();
      } catch (error) {
        console.error('Failed to bulk update', error);
        alert('Failed to save bulk changes');
      }
    }

    setIsBulkEditMode(false);
  };

  const handleBulkChange = (index, field, value) => {
    const nextDraft = [...draftProducts];
    nextDraft[index] = { ...nextDraft[index], [field]: value };
    setDraftProducts(nextDraft);
  };

  const toggleVisibility = async (product) => {
    try {
      const updatedVisibility = product.isVisible === false;
      await axios.put(`${API_URL}/products/${product._id}`, {
        isVisible: updatedVisibility,
      });
      fetchData();
    } catch {
      alert('Failed to update product visibility');
    }
  };

  return (
    <div className="bg-slate-50 pt-24">
      <section className="relative overflow-hidden pb-12 pt-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,76,143,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,102,0,0.1),transparent_25%)]" />
        <div className="page-shell relative">
          <div className="surface-card p-8 sm:p-10">
            <p className="section-kicker">Admin Dashboard</p>
            <h1 className="mt-6 text-4xl font-bold text-slate-950 sm:text-5xl">
              Manage products, categories and visibility settings.
            </h1>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Products', value: products.length },
                { label: 'Categories', value: categories.length },
                { label: 'Bulk Edit', value: isBulkEditMode ? 'Active' : 'Off' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold text-slate-950">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-8">
        <div className="page-shell space-y-8">
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="surface-card p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-kicker">Products</p>
                  <h2 className="mt-5 text-2xl font-bold text-slate-950">
                    {editingId ? 'Edit product details' : 'Add a new product'}
                  </h2>
                </div>
                {editingId && (
                  <span className="rounded-full border border-mscoBlue/15 bg-mscoBlue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-mscoBlue">
                    Edit mode
                  </span>
                )}
              </div>

              <form onSubmit={handleProductSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={productForm.name}
                    onChange={(event) =>
                      setProductForm({ ...productForm, name: event.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    value={productForm.description}
                    onChange={(event) =>
                      setProductForm({
                        ...productForm,
                        description: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Price (₹)</label>
                    <input
                      type="number"
                      required
                      className="form-input"
                      value={productForm.price}
                      onChange={(event) =>
                        setProductForm({ ...productForm, price: event.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      className="form-input"
                      value={productForm.category}
                      onChange={(event) =>
                        setProductForm({
                          ...productForm,
                          category: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Product Image
                  </p>
                  <div className="mt-4 space-y-4">
                    <input
                      type="file"
                      accept="image/*"
                      className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-mscoBlue file:px-5 file:py-3 file:text-sm file:font-semibold file:text-white hover:file:brightness-110"
                      onChange={(event) =>
                        setProductForm({
                          ...productForm,
                          imageFile: event.target.files[0],
                        })
                      }
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Image URL (optional)"
                      value={productForm.image}
                      onChange={(event) =>
                        setProductForm({ ...productForm, image: event.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button type="submit" className="btn-dark w-full justify-center rounded-2xl py-4">
                    <Save size={16} />
                    {editingId ? 'Update Product' : 'Save Product'}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setProductForm(emptyProductForm);
                      }}
                      className="btn-secondary w-full justify-center rounded-2xl py-4"
                    >
                      <X size={16} />
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="surface-card p-8">
              <div>
                <p className="section-kicker section-kicker-warm">Categories</p>
                <h2 className="mt-5 text-2xl font-bold text-slate-950">
                  Add a new category
                </h2>
              </div>

              <form onSubmit={handleCategorySubmit} className="mt-8 space-y-5">
                <div>
                  <label className="form-label">Category Name</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={categoryForm.name}
                    onChange={(event) =>
                      setCategoryForm({ ...categoryForm, name: event.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="form-label">Slug</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={categoryForm.slug}
                    onChange={(event) =>
                      setCategoryForm({ ...categoryForm, slug: event.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    value={categoryForm.description}
                    onChange={(event) =>
                      setCategoryForm({
                        ...categoryForm,
                        description: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Category Cover Image
                  </p>
                  <div className="mt-4 space-y-4">
                    <input
                      type="file"
                      accept="image/*"
                      className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-mscoGreen file:px-5 file:py-3 file:text-sm file:font-semibold file:text-white hover:file:brightness-110"
                      onChange={(event) =>
                        setCategoryForm({
                          ...categoryForm,
                          imageFile: event.target.files[0],
                        })
                      }
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Image URL (optional)"
                      value={categoryForm.image}
                      onChange={(event) =>
                        setCategoryForm({ ...categoryForm, image: event.target.value })
                      }
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full justify-center rounded-2xl py-4">
                  <Plus size={16} />
                  Save Category
                </button>
              </form>
            </div>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="section-kicker">Inventory Table</p>
                <h2 className="mt-5 text-2xl font-bold text-slate-950">
                  Manage Products ({products.length})
                </h2>
              </div>

              {isBulkEditMode ? (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setIsBulkEditMode(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="button" onClick={saveBulkUpdates} className="btn-primary">
                    Save Bulk Changes
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDraftProducts([...products]);
                    setIsBulkEditMode(true);
                  }}
                  className="btn-dark"
                >
                  Enable Bulk Edit
                </button>
              )}
            </div>

            <div className="table-shell overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Brand</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(isBulkEditMode ? draftProducts : products).map((product, index) => (
                    <tr key={product._id}>
                      <td>
                        {isBulkEditMode ? (
                          <input
                            type="text"
                            className="form-input min-w-[220px]"
                            value={product.name || ''}
                            onChange={(event) =>
                              handleBulkChange(index, 'name', event.target.value)
                            }
                          />
                        ) : (
                          <div className="min-w-[220px]">
                            <p className="font-semibold text-slate-900">{product.name}</p>
                            {product.isVisible === false && (
                              <span className="mt-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                                Hidden
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td>
                        {isBulkEditMode ? (
                          <input
                            type="text"
                            className="form-input min-w-[180px]"
                            value={product.category || ''}
                            onChange={(event) =>
                              handleBulkChange(index, 'category', event.target.value)
                            }
                          />
                        ) : (
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                            {product.category}
                          </span>
                        )}
                      </td>
                      <td>
                        {isBulkEditMode ? (
                          <input
                            type="text"
                            className="form-input min-w-[150px]"
                            value={product.brand || ''}
                            onChange={(event) =>
                              handleBulkChange(index, 'brand', event.target.value)
                            }
                          />
                        ) : (
                          <span>{product.brand || '-'}</span>
                        )}
                      </td>
                      <td>
                        {isBulkEditMode ? (
                          <input
                            type="number"
                            className="form-input min-w-[120px]"
                            value={product.price || ''}
                            onChange={(event) =>
                              handleBulkChange(index, 'price', event.target.value)
                            }
                          />
                        ) : (
                          <span>₹{product.price}</span>
                        )}
                      </td>
                      <td>
                        {isBulkEditMode ? (
                          <input
                            type="number"
                            className="form-input min-w-[120px]"
                            value={product.stock || ''}
                            onChange={(event) =>
                              handleBulkChange(index, 'stock', event.target.value)
                            }
                          />
                        ) : (
                          <span>{product.stock || 0}</span>
                        )}
                      </td>
                      <td>
                        {!isBulkEditMode && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleVisibility(product)}
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                              title={product.isVisible === false ? 'Show Product' : 'Hide Product'}
                            >
                              {product.isVisible === false ? (
                                <EyeOff size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditClick(product)}
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-mscoBlue hover:border-mscoBlue/20"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product._id)}
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-red-500 hover:border-red-100"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                  {products.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-slate-500">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <div className="mb-6">
              <p className="section-kicker section-kicker-warm">Category Table</p>
              <h2 className="mt-5 text-2xl font-bold text-slate-950">
                Manage Categories ({categories.length})
              </h2>
            </div>

            <div className="table-shell overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Slug</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category._id}>
                      <td className="font-semibold text-slate-900">{category.name}</td>
                      <td className="text-slate-500">{category.slug}</td>
                      <td>
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.name}
                            className="h-12 w-12 rounded-xl object-cover"
                          />
                        ) : (
                          <span className="text-slate-400">None</span>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => deleteCategory(category._id)}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-red-500 hover:border-red-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {categories.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center text-slate-500">
                        No categories found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPremium;
