
import { Link } from 'react-router'
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
} from 'lucide-react'

function Home() {
  const categories = [
    { name: 'Sneakers', color: 'bg-[#E7E1D7]' },
    { name: 'Casual Shoes', color: 'bg-[#A5AD91]' },
    { name: 'Sports Shoes', color: 'bg-[#D8D8D0]' },
    { name: 'Formal Shoes', color: 'bg-[#C6A77B]' },
  ]

  const products = [
    { name: 'Everyday Sneakers', category: 'Casual Wear', price: 'KSh 3,500', color: 'bg-[#E7E1D7]' },
    { name: 'Urban Street Runner', category: 'Sports Wear', price: 'KSh 4,200', color: 'bg-[#A5AD91]' },
    { name: 'Classic Low Tops', category: 'Lifestyle', price: 'KSh 3,800', color: 'bg-[#D8D8D0]' },
    { name: 'Essential Trainers', category: 'Everyday Wear', price: 'KSh 4,500', color: 'bg-[#C6A77B]' },
  ]

  return (
    <main className="bg-[#F5F2EB] text-[#222321]">

      {/* Hero Section */}
      <section className="mx-auto grid max-w-350 items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">

        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#73766C]">
            Step Into Your Style
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Find Your
            <span className="block text-[#73766C]">Perfect Step.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
            Discover footwear that brings comfort, confidence and effortless style together. Your next favourite pair starts here.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/shop" className="inline-flex items-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#73766C]">
              Shop Collection <ArrowRight size={19} />
            </Link>

            <Link to="/about" className="inline-flex items-center gap-3 rounded-xl border border-[#222321]/20 px-8 py-4 font-semibold transition hover:bg-white">
              Discover UrbanWear
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-[#222321]/10 pt-7">
            <div>
              <h3 className="text-2xl font-bold">Style</h3>
              <p className="mt-1 text-sm text-gray-500">For every day</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Comfort</h3>
              <p className="mt-1 text-sm text-gray-500">Every step matters</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Choice</h3>
              <p className="mt-1 text-sm text-gray-500">For everyone</p>
            </div>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className="relative">
          <div className="flex h-100 items-center justify-center rounded-3xl bg-[#A5AD91] md:h-125">
            <div className="text-center text-[#222321]/60">
              <ShoppingBag size={55} strokeWidth={1} className="mx-auto" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-widest">
                Hero Shoe Image
              </p>
              <p className="mt-2 text-xs">Image placeholder</p>
            </div>
          </div>

          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-5 shadow-lg md:-left-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#73766C]">
              UrbanWear
            </p>
            <p className="mt-1 font-bold">Your style. Your steps.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white px-5 py-20 md:px-10">
        <div className="mx-auto max-w-350">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
                Find Your Fit
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Shop By Category
              </h2>
            </div>

            <Link to="/shop" className="inline-flex items-center gap-2 font-semibold hover:text-[#73766C]">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {categories.map(function (category) {
              return (
                <Link to="/shop" key={category.name} className="group">
                  <div className={`flex h-48 items-center justify-center rounded-2xl ${category.color} transition duration-300 group-hover:scale-[1.02] md:h-64`}>
                    <ShoppingBag size={45} strokeWidth={1} className="text-[#222321]/40" />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-semibold">{category.name}</h3>
                    <ArrowRight size={18} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-350 px-5 py-20 md:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
              Selected For You
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Featured Collection
            </h2>
            <p className="mt-3 text-gray-600">
              Explore styles worth stepping into.
            </p>
          </div>

          <Link to="/shop" className="inline-flex items-center gap-2 font-semibold hover:text-[#73766C]">
            Shop All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map(function (product) {
            return (
              <div key={product.name} className="group">
                <div className={`relative flex h-52 items-center justify-center overflow-hidden rounded-2xl ${product.color} md:h-72`}>
                  <ShoppingBag size={45} strokeWidth={1} className="text-[#222321]/40" />

                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold">
                    Featured
                  </span>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-gray-500">{product.category}</p>
                  <h3 className="mt-2 font-semibold">{product.name}</h3>
                  <p className="mt-2 font-bold">{product.price}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="px-5 pb-20 md:px-10">
        <div className="mx-auto grid max-w-350 overflow-hidden rounded-3xl bg-[#222321] md:grid-cols-2">

          <div className="flex flex-col justify-center px-8 py-14 text-white md:px-14 md:py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#A5AD91]">
              The UrbanWear Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Every Step Tells A Story.
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-gray-300">
              Whether you're heading out, keeping active or expressing your everyday style, find footwear that moves with you.
            </p>

            <Link to="/shop" className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-[#A5AD91] px-7 py-4 font-semibold text-[#222321] transition hover:bg-white">
              Explore Collection <ArrowRight size={19} />
            </Link>
          </div>

          <div className="flex min-h-80 items-center justify-center bg-[#A5AD91]">
            <div className="text-center text-[#222321]/60">
              <ShoppingBag size={55} strokeWidth={1} className="mx-auto" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-widest">
                Campaign Image
              </p>
              <p className="mt-2 text-xs">Image placeholder</p>
            </div>
          </div>

        </div>
      </section>

      {/* Why UrbanWear */}
      <section className="bg-white px-5 py-20 md:px-10">
        <div className="mx-auto max-w-350">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
              Why UrbanWear
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              More Than Just Footwear
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#A5AD91]/20">
                <Truck size={28} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Convenient Delivery</h3>
              <p className="mt-3 leading-7 text-gray-600">
                Get your chosen footwear delivered to your doorstep.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#A5AD91]/20">
                <ShieldCheck size={28} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Shopping With Confidence</h3>
              <p className="mt-3 leading-7 text-gray-600">
                Enjoy a simple and straightforward shopping experience.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#A5AD91]/20">
                <Headphones size={28} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Customer Support</h3>
              <p className="mt-3 leading-7 text-gray-600">
                We're here to help you find the right pair.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="px-5 py-20 text-center md:px-10 md:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            Your Next Pair Awaits
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Ready To Find Your Style?
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Discover footwear that fits your lifestyle and makes every step count.
          </p>

          <Link to="/shop" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#73766C]">
            Start Shopping <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Home
