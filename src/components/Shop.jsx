
import { useState } from 'react'
import { Link } from 'react-router'
import {
  Search,
  ShoppingBag,
  ArrowRight,
  SlidersHorizontal,
  Star,
} from 'lucide-react'

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const categories = ['All', 'Sneakers', 'Casual', 'Sports', 'Formal']

  const products = [
    { id: 1, name: 'Classic Street Sneakers', category: 'Sneakers', price: 3500, color: 'bg-[#E7E1D7]', tag: 'Popular' },
    { id: 2, name: 'Urban Running Shoes', category: 'Sports', price: 4200, color: 'bg-[#A5AD91]', tag: 'New' },
    { id: 3, name: 'Everyday Casual Shoes', category: 'Casual', price: 2800, color: 'bg-[#D8D8D0]', tag: '' },
    { id: 4, name: 'Classic Formal Shoes', category: 'Formal', price: 5000, color: 'bg-[#C6A77B]', tag: '' },
    { id: 5, name: 'Minimal White Sneakers', category: 'Sneakers', price: 3800, color: 'bg-[#E7E1D7]', tag: 'Popular' },
    { id: 6, name: 'Active Sport Trainers', category: 'Sports', price: 4500, color: 'bg-[#D8D8D0]', tag: '' },
    { id: 7, name: 'Comfort Slip-ons', category: 'Casual', price: 2500, color: 'bg-[#C6A77B]', tag: 'New' },
    { id: 8, name: 'Modern Office Shoes', category: 'Formal', price: 5500, color: 'bg-[#A5AD91]', tag: '' },
  ]

  const filteredProducts = products.filter(function (product) {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const displayedProducts = [...filteredProducts]

  if (sortBy === 'low') {
    displayedProducts.sort(function (a, b) {
      return a.price - b.price
    })
  }

  if (sortBy === 'high') {
    displayedProducts.sort(function (a, b) {
      return b.price - a.price
    })
  }

  return (
    <main className="bg-[#F5F2EB] text-[#222321]">

      {/* Shop Hero */}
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
              Explore footwear for every occasion. From everyday essentials to standout styles, find the pair that feels like you.
            </p>

            <a href="#products" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#A5AD91] px-8 py-4 font-semibold text-[#222321] transition hover:bg-white">
              Explore Products <ArrowRight size={19} />
            </a>
          </div>

          {/* Shop Banner Image Placeholder */}
          <div className="flex h-80 items-center justify-center rounded-3xl bg-[#A5AD91] md:h-100">
            <div className="text-center text-[#222321]/60">
              <ShoppingBag size={55} strokeWidth={1} className="mx-auto" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-widest">
                Shop Banner Image
              </p>
              <p className="mt-2 text-xs">Image placeholder</p>
            </div>
          </div>

        </div>
      </section>

      {/* Shop Content */}
      <section id="products" className="mx-auto max-w-350 px-5 py-16 md:px-10 md:py-20">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            Find Your Favourite
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Our Collection</h2>
          <p className="mt-3 text-gray-600">Browse our footwear collection and find your perfect fit.</p>
        </div>

        {/* Search */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={function (event) {
                setSearch(event.target.value)
              }}
              placeholder="Search for shoes..."
              className="w-full rounded-xl border border-stone-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-[#A5AD91]"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={19} className="text-[#73766C]" />
            <label htmlFor="sort" className="text-sm font-medium">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={function (event) {
                setSortBy(event.target.value)
              }}
              className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A5AD91]"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map(function (category) {
            return (
              <button
                key={category}
                type="button"
                onClick={function () {
                  setSelectedCategory(category)
                }}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-[#222321] text-white'
                    : 'border border-stone-300 bg-white text-gray-600 hover:border-[#222321]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Product Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-[#222321]">{displayedProducts.length}</span> products
          </p>
          <p className="hidden text-sm text-gray-500 sm:block">Your style. Your steps.</p>
        </div>

        {/* Products */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {displayedProducts.map(function (product) {
              return (
                <div key={product.id} className="group">

                  {/* Product Image Placeholder */}
                  <div className={`relative flex h-52 items-center justify-center overflow-hidden rounded-2xl ${product.color} md:h-72`}>
                    <ShoppingBag size={45} strokeWidth={1} className="text-[#222321]/40 transition duration-300 group-hover:scale-110" />

                    {product.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Product Information */}
                  <div className="pt-4">
                    <p className="text-xs text-gray-500">{product.category}</p>
                    <h3 className="mt-2 font-semibold leading-6">{product.name}</h3>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <p className="font-bold">KSh {product.price.toLocaleString('en-KE')}</p>
                      <div className="flex items-center gap-1 text-xs text-[#A58A55]">
                        <Star size={14} fill="currentColor" />
                        <span>New</span>
                      </div>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-5 py-20 text-center">
            <Search size={40} className="mx-auto text-[#A5AD91]" />
            <h3 className="mt-5 text-xl font-semibold">No products found</h3>
            <p className="mt-2 text-gray-500">Try another search or category.</p>

            <button
              type="button"
              onClick={function () {
                setSearch('')
                setSelectedCategory('All')
              }}
              className="mt-6 rounded-xl bg-[#222321] px-6 py-3 font-semibold text-white transition hover:bg-[#73766C]"
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* Bottom Banner */}
      <section className="bg-white px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-350 rounded-3xl bg-[#E7E1D7] px-6 py-14 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            Your Style Starts Here
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Every Step Deserves Style.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
            Discover footwear that brings together comfort, confidence and everyday style.
          </p>

          <Link to="/about" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#73766C]">
            About UrbanWear <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Shop
