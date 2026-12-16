import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Search, ArrowRight, SlidersHorizontal } from "lucide-react";
import { getProducts, getCategories } from "../data/api";
import ProductCard from "./ProductCard";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function loadShop() {
      try {
        const productData = await getProducts();
        const categoryData = await getCategories();

        setProducts(productData);
        setCategories(categoryData);
      } catch (error) {
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadShop();
  }, []);

  const filteredProducts = products.filter(function (product) {
    const matchesCategory =
      selectedCategory === "All" || product.category_name === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const displayedProducts = [...filteredProducts];

  if (sortBy === "low") {
    displayedProducts.sort(function (a, b) {
      return a.price - b.price;
    });
  }

  if (sortBy === "high") {
    displayedProducts.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  const bannerImage = products
    .find(function (product) {
      return product.variants?.some(function (variant) {
        return variant.image;
      });
    })
    ?.variants?.find(function (variant) {
      return variant.image;
    })?.image;

  return (
    <main className="bg-[#F5F2EB] text-[#222321]">
      <section className="bg-[#222321] px-5 py-16 text-white md:px-10 md:py-24">
        <div className="mx-auto grid max-w-350 items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A5AD91]">
              The UrbanWear Collection
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">
              Find Your
              <span className="block text-[#A5AD91]">Next Pair.</span>
            </h1>

            <p className="mt-6 max-w-lg leading-8 text-gray-300">
              Explore footwear for every occasion. From everyday essentials to
              standout styles, find the pair that feels like you.
            </p>

            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#A5AD91] px-8 py-4 font-semibold text-[#222321] transition hover:bg-white"
            >
              Explore Products <ArrowRight size={19} />
            </a>
          </div>

          <div className="flex h-80 items-center justify-center overflow-hidden rounded-3xl md:h-100">
            {bannerImage && (
              <img
                src={bannerImage}
                alt="UrbanWear footwear collection"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      <section
        id="products"
        className="mx-auto max-w-350 px-5 py-16 md:px-10 md:py-20"
      >
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            Find Your Favourite
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Our Collection
          </h2>
          <p className="mt-3 text-gray-600">
            Browse our footwear collection and find your perfect fit.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={function (event) {
                setSearch(event.target.value);
              }}
              placeholder="Search for shoes..."
              className="w-full rounded-xl border border-stone-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-[#A5AD91]"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={19} className="text-[#73766C]" />
            <label htmlFor="sort" className="text-sm font-medium">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={function (event) {
                setSortBy(event.target.value);
              }}
              className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A5AD91]"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={function () {
              setSelectedCategory("All");
            }}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
              selectedCategory === "All"
                ? "bg-[#222321] text-white"
                : "border border-stone-300 bg-white text-gray-600 hover:border-[#222321]"
            }`}
          >
            All
          </button>

          {categories.map(function (category) {
            return (
              <button
                key={category.id}
                type="button"
                onClick={function () {
                  setSelectedCategory(category.name);
                }}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                  selectedCategory === category.name
                    ? "bg-[#222321] text-white"
                    : "border border-stone-300 bg-white text-gray-600 hover:border-[#222321]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing{" "}
            <span className="font-semibold text-[#222321]">
              {displayedProducts.length}
            </span>{" "}
            products
          </p>
          <p className="hidden text-sm text-gray-500 sm:block">
            Your style. Your steps.
          </p>
        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-500">Loading products...</p>
        ) : error ? (
          <p className="py-16 text-center text-red-600">{error}</p>
        ) : displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {displayedProducts.map(function (product) {
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-5 py-20 text-center">
            <Search size={40} className="mx-auto text-[#A5AD91]" />
            <h3 className="mt-5 text-xl font-semibold">No products found</h3>
            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={function () {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-6 rounded-xl bg-[#222321] px-6 py-3 font-semibold text-white transition hover:bg-[#73766C]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-white px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-350 rounded-3xl bg-[#E7E1D7] px-6 py-14 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            Your Style Starts Here
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Every Step Deserves Style.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
            Discover footwear that brings together comfort, confidence and
            everyday style.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#73766C]"
          >
            About UrbanWear <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Shop;
