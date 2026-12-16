import { Link } from "react-router";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Layers,
  Package,
  Palette,
  ShoppingCart,
  Plus,
  Trash2,
  RefreshCw,
  Menu,
  X,
  LogOut,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function Input({ label, value, onChange, type = "text", required = true }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500"
      />
    </label>
  );
}

function ImageUpload({ label, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        type="file"
        accept="image/*"
        onChange={function (event) {
          onChange(event.target.files[0]);
        }}
        className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
      />
    </label>
  );
}

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState(null);

  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);

  const [productForm, setProductForm] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    is_available: true,
  });

  const [variantForm, setVariantForm] = useState({
    product: "",
    color: "",
    size: "",
    stock: "",
  });

  const [variantImage, setVariantImage] = useState(null);

  const token = localStorage.getItem("access");

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  function logout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/account";
  }

  async function apiRequest(url, options = {}) {
    const headers = {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers,
    });

    const data = await response.json().catch(function () {
      return {};
    });

    if (!response.ok) {
      throw new Error(data.detail || JSON.stringify(data) || "Request failed");
    }

    return data;
  }

  async function loadData() {
    setLoading(true);

    try {
      const categoryData = await apiRequest("/categories/");
      const productData = await apiRequest("/products/");
      const variantData = await apiRequest("/variants/");

      setCategories(categoryData);
      setProducts(productData);
      setVariants(variantData);
    } catch (error) {
      showMessage(error.message, "error");
    }

    setLoading(false);
  }

  useEffect(function () {
    loadData();
  }, []);

  async function addCategory(event) {
    event.preventDefault();

    const formData = new FormData();
    formData.append("name", categoryName);

    if (categoryImage) {
      formData.append("image", categoryImage);
    }

    try {
      await apiRequest("/categories/", {
        method: "POST",
        body: formData,
      });

      setCategoryName("");
      setCategoryImage(null);
      showMessage("Category added successfully.");
      loadData();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  async function addProduct(event) {
    event.preventDefault();

    try {
      await apiRequest("/products/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm),
      });

      setProductForm({
        category: "",
        name: "",
        description: "",
        price: "",
        is_available: true,
      });

      showMessage("Product added successfully.");
      loadData();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  async function addVariant(event) {
    event.preventDefault();

    const formData = new FormData();

    formData.append("product", variantForm.product);
    formData.append("color", variantForm.color);
    formData.append("size", variantForm.size);
    formData.append("stock", variantForm.stock);

    if (variantImage) {
      formData.append("image", variantImage);
    }

    try {
      await apiRequest("/variants/", {
        method: "POST",
        body: formData,
      });

      setVariantForm({
        product: "",
        color: "",
        size: "",
        stock: "",
      });

      setVariantImage(null);
      showMessage("Product variant added successfully.");
      loadData();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  async function deleteItem() {
    if (!deleteRequest) return;

    const { endpoint, id } = deleteRequest;

    try {
      await apiRequest(`${endpoint}${id}/`, {
        method: "DELETE",
      });

      setDeleteRequest(null);
      showMessage("Item deleted successfully.");
      loadData();
    } catch (error) {
      setDeleteRequest(null);
      showMessage(error.message, "error");
    }
  }

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Categories", icon: Layers },
    { name: "Products", icon: Package },
    { name: "Variants", icon: Palette },
    { name: "Orders", icon: ShoppingCart },
  ];

  function StatCard({ title, value, icon: Icon }) {
    return (
      <div className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{title}</p>
          <Icon size={21} className="text-violet-600" />
        </div>
        <h2 className="mt-4 text-3xl font-bold text-slate-900">{value}</h2>
      </div>
    );
  }

  function SectionTitle({ title, description }) {
    return (
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    );
  }

  function renderOverview() {
    return (
      <>
        <SectionTitle
          title="Overview"
          description="Your UrbanWear store at a glance."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Categories"
            value={categories.length}
            icon={Layers}
          />
          <StatCard title="Products" value={products.length} icon={Package} />
          <StatCard title="Variants" value={variants.length} icon={Palette} />
          <StatCard title="Orders" value="—" icon={ShoppingCart} />
        </div>

        <div className="mt-8 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">Recent products</h3>

          {products.slice(0, 5).map(function (product) {
            return (
              <div
                key={product.id}
                className="flex justify-between border-b border-slate-100 py-4 last:border-0"
              >
                <span className="font-medium">{product.name}</span>
                <span className="text-sm text-slate-500">
                  KSh {Number(product.price).toLocaleString("en-KE")}
                </span>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function renderCategories() {
    return (
      <>
        <SectionTitle
          title="Categories"
          description="Create and manage your shoe categories."
        />

        <form
          onSubmit={addCategory}
          className="mb-8 grid gap-4 rounded-2xl bg-white/80 p-6 shadow-sm md:grid-cols-2"
        >
          <Input
            label="Category name"
            value={categoryName}
            onChange={function (event) {
              setCategoryName(event.target.value);
            }}
          />

          <ImageUpload label="Category image" onChange={setCategoryImage} />

          <button className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-700 md:col-span-2">
            <Plus size={18} className="mr-2 inline" />
            Add category
          </button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map(function (category) {
            return (
              <div
                key={category.id}
                className="rounded-2xl bg-white p-4 shadow-sm"
              >
                {category.image && (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="mb-4 h-40 w-full rounded-xl object-cover"
                  />
                )}
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">{category.name}</h3>
                  <button
                    onClick={function () {
                      setDeleteRequest({
                        endpoint: "/categories/",
                        id: category.id,
                        name: category.name,
                        type: "category",
                      });
                    }}
                    className="text-red-500"
                    aria-label="Delete category"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function renderProducts() {
    return (
      <>
        <SectionTitle
          title="Products"
          description="Add shoes and manage your product catalogue."
        />

        <form
          onSubmit={addProduct}
          className="mb-8 grid gap-4 rounded-2xl bg-white/80 p-6 shadow-sm md:grid-cols-2"
        >
          <label>
            <span className="mb-2 block text-sm font-medium">Category</span>
            <select
              required
              value={productForm.category}
              onChange={function (event) {
                setProductForm({
                  ...productForm,
                  category: event.target.value,
                });
              }}
              className="w-full rounded-xl border border-slate-200 bg-white p-3"
            >
              <option value="">Choose category</option>
              {categories.map(function (category) {
                return (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                );
              })}
            </select>
          </label>

          <Input
            label="Product name"
            value={productForm.name}
            onChange={function (event) {
              setProductForm({ ...productForm, name: event.target.value });
            }}
          />

          <Input
            label="Price (KSh)"
            type="number"
            value={productForm.price}
            onChange={function (event) {
              setProductForm({ ...productForm, price: event.target.value });
            }}
          />

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Description</span>
            <textarea
              required
              value={productForm.description}
              onChange={function (event) {
                setProductForm({
                  ...productForm,
                  description: event.target.value,
                });
              }}
              className="w-full rounded-xl border border-slate-200 p-3"
            />
          </label>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={productForm.is_available}
              onChange={function (event) {
                setProductForm({
                  ...productForm,
                  is_available: event.target.checked,
                });
              }}
            />
            Product is available
          </label>

          <button className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white md:col-span-2">
            <Plus size={18} className="mr-2 inline" />
            Add product
          </button>
        </form>

        <div className="space-y-3">
          {products.map(function (product) {
            return (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-sm"
              >
                <div>
                  <h3 className="font-bold">{product.name}</h3>
                  <p className="text-sm text-slate-500">
                    KSh {Number(product.price).toLocaleString("en-KE")}
                  </p>
                  <p className="text-xs text-slate-400">
                    {product.is_available ? "Available" : "Unavailable"}
                  </p>
                </div>

                <button
                  onClick={function () {
                    setDeleteRequest({
                      endpoint: "/products/",
                      id: product.id,
                      name: product.name,
                      type: "product",
                    });
                  }}
                  className="text-red-500"
                  aria-label="Delete product"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function renderVariants() {
    return (
      <>
        <SectionTitle
          title="Product variants"
          description="Manage shoe colours, sizes, images and stock."
        />

        <form
          onSubmit={addVariant}
          className="mb-8 grid gap-4 rounded-2xl bg-white/80 p-6 shadow-sm md:grid-cols-2"
        >
          <label>
            <span className="mb-2 block text-sm font-medium">Product</span>
            <select
              required
              value={variantForm.product}
              onChange={function (event) {
                setVariantForm({ ...variantForm, product: event.target.value });
              }}
              className="w-full rounded-xl border border-slate-200 bg-white p-3"
            >
              <option value="">Choose product</option>
              {products.map(function (product) {
                return (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                );
              })}
            </select>
          </label>

          <Input
            label="Colour"
            value={variantForm.color}
            onChange={function (event) {
              setVariantForm({ ...variantForm, color: event.target.value });
            }}
          />

          <Input
            label="Shoe size"
            type="number"
            value={variantForm.size}
            onChange={function (event) {
              setVariantForm({ ...variantForm, size: event.target.value });
            }}
          />

          <Input
            label="Stock quantity"
            type="number"
            value={variantForm.stock}
            onChange={function (event) {
              setVariantForm({ ...variantForm, stock: event.target.value });
            }}
          />

          <ImageUpload label="Variant image" onChange={setVariantImage} />

          <button className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white md:col-span-2">
            <Plus size={18} className="mr-2 inline" />
            Add variant
          </button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {variants.map(function (variant) {
            return (
              <div
                key={variant.id}
                className="rounded-2xl bg-white p-4 shadow-sm"
              >
                {variant.image && (
                  <img
                    src={variant.image}
                    alt={`${variant.color} shoe`}
                    className="mb-4 h-40 w-full rounded-xl object-cover"
                  />
                )}
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-bold">{variant.color}</h3>
                    <p className="text-sm text-slate-500">
                      Size {variant.size} · Stock {variant.stock}
                    </p>
                  </div>
                  <button
                    onClick={function () {
                      setDeleteRequest({
                        endpoint: "/variants/",
                        id: variant.id,
                        name: `${variant.color} - Size ${variant.size}`,
                        type: "variant",
                      });
                    }}
                    className="text-red-500"
                    aria-label="Delete variant"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function renderOrders() {
    return (
      <>
        <SectionTitle
          title="Orders"
          description="Manage customer orders and delivery progress."
        />

        <div className="rounded-2xl border border-violet-200 bg-white/80 p-6">
          <ShoppingCart size={30} className="text-violet-600" />
          <h3 className="mt-4 text-lg font-bold">Order management</h3>
          <p className="mt-2 text-sm text-slate-500">
            The backend currently accepts new orders. We still need to add admin
            endpoints to list orders and update their statuses.
          </p>
        </div>
      </>
    );
  }

  function renderContent() {
    if (activeTab === "Categories") return renderCategories();
    if (activeTab === "Products") return renderProducts();
    if (activeTab === "Variants") return renderVariants();
    if (activeTab === "Orders") return renderOrders();

    return renderOverview();
  }

  return (
    <div className="min-h-screen bg-[#F3F0FA] text-slate-900 md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/60 bg-[#17152B] p-6 text-white md:flex">
        <Link to="/" className="inline-block text-2xl font-bold">
          Urban<span className="text-violet-400">Wear</span>
        </Link>

        <p className="mt-1 text-xs text-slate-400">ADMINISTRATION</p>

        <nav className="mt-12 flex-1 space-y-2">
          {navigation.map(function (item) {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={function () {
                  setActiveTab(item.name);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm ${
                  activeTab === item.name
                    ? "bg-violet-600 text-white"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="mt-8 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-300 hover:bg-red-500/10"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#17152B] p-6 text-white md:hidden">
          <div className="mb-10 flex items-center justify-between">
            <Link
              to="/"
              onClick={function () {
                setMenuOpen(false);
              }}
              className="text-2xl font-bold"
            >
              Urban<span className="text-violet-400">Wear</span>
            </Link>

            <button
              onClick={function () {
                setMenuOpen(false);
              }}
            >
              <X size={25} />
            </button>
          </div>

          <nav className="flex-1 space-y-3">
            {navigation.map(function (item) {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={function () {
                    setActiveTab(item.name);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left ${
                    activeTab === item.name
                      ? "bg-violet-600"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl p-3 text-left font-semibold text-red-300 hover:bg-red-500/10"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      )}

      <main className="min-w-0 flex-1 p-5 md:p-9">
        <header className="mb-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={function () {
                setMenuOpen(true);
              }}
              className="md:hidden"
            >
              <Menu size={25} />
            </button>
            <div>
              <p className="text-sm text-slate-500">UrbanWear Admin</p>
              <h1 className="text-2xl font-bold">{activeTab}</h1>
            </div>
          </div>

          <button
            onClick={loadData}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold shadow-sm"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </header>

        {message && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between gap-4 rounded-xl border p-4 shadow-sm ${
              messageType === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            <div className="flex items-center gap-3">
              {messageType === "error" ? (
                <AlertCircle size={21} />
              ) : (
                <CheckCircle size={21} />
              )}
              <p className="text-sm font-medium">{message}</p>
            </div>

            <button
              onClick={function () {
                setMessage("");
              }}
              className="rounded-lg p-1 hover:bg-black/5"
              aria-label="Dismiss notification"
            >
              <X size={19} />
            </button>
          </div>
        )}

        {loading ? (
          <p className="py-16 text-center text-slate-500">
            Loading your store...
          </p>
        ) : (
          renderContent()
        )}
      </main>

      {deleteRequest && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle size={25} />
            </div>

            <h2 id="delete-title" className="text-xl font-bold text-slate-900">
              Delete {deleteRequest.type}?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">
                {deleteRequest.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={function () {
                  setDeleteRequest(null);
                }}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={deleteItem}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
