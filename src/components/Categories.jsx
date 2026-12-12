
import { Link } from 'react-router'
import { ArrowRight, Footprints } from 'lucide-react'

function Categories() {
  const categories = [
    { name: 'Sneakers', description: 'Everyday style, made effortless.', color: 'bg-[#E7E1D7]' },
    { name: 'Casual Shoes', description: 'Comfort for wherever life takes you.', color: 'bg-[#A5AD91]' },
    { name: 'Sports Shoes', description: 'Made to keep you moving.', color: 'bg-[#D8D8D0]' },
    { name: 'Formal Shoes', description: 'A refined finish for every occasion.', color: 'bg-[#C6A77B]' },
  ]

  return (
    <main className="bg-[#F5F2EB] text-[#222321]">
      {/* Hero */}
      <section className="bg-[#222321] px-5 py-16 text-white md:px-10 md:py-24">
        <div className="mx-auto max-w-350 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A5AD91]">Explore UrbanWear</p>
          <h1 className="mt-5 text-5xl font-bold md:text-7xl">
            Find Your <span className="text-[#A5AD91]">Style.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-300">
            From everyday essentials to performance footwear, explore collections made for every step.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-350">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">Browse collections</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Shop by category</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-gray-600">
              Whatever your day looks like, find footwear that fits your lifestyle.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(function (category) {
              return (
                <div key={category.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className={`flex h-64 items-center justify-center ${category.color}`}>
                    <Footprints size={76} strokeWidth={1} className="text-[#222321]/40 transition group-hover:scale-110" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">{category.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">{category.description}</p>
                    <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#73766C] transition hover:text-[#222321]">
                      Explore collection <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-6 rounded-3xl bg-[#A5AD91] px-8 py-12 text-center md:flex-row md:px-14 md:text-left">
          <div>
            <h2 className="text-3xl font-bold">Your next favourite pair awaits.</h2>
            <p className="mt-3 text-sm text-[#222321]/70">Explore the complete UrbanWear collection.</p>
          </div>
          <Link to="/shop" className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#222321] px-7 py-4 font-semibold text-white transition hover:bg-[#73766C]">
            Shop all shoes <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Categories
