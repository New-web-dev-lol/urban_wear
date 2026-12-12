
import { Link } from 'react-router'
import { ArrowRight, Footprints, Heart, Sparkles } from 'lucide-react'
import shoeImage from '../assets/images/urbanwear.png'

function About() {
  const values = [
    {
      icon: <Footprints size={28} strokeWidth={1.5} />,
      title: 'Everyday Comfort',
      description: 'Footwear should feel as good as it looks. We focus on styles that fit naturally into everyday life.',
    },
    {
      icon: <Sparkles size={28} strokeWidth={1.5} />,
      title: 'Effortless Style',
      description: 'From simple everyday looks to standout styles, find footwear that complements your personality.',
    },
    {
      icon: <Heart size={28} strokeWidth={1.5} />,
      title: 'For Everyone',
      description: 'Style has no age limit. UrbanWear brings footwear choices for different tastes, needs and lifestyles.',
    },
  ]

  return (
    <main className="bg-stone-50 text-gray-900">

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-stone-500">About UrbanWear</p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            More than shoes.
            <span className="block text-stone-500">It's your style.</span>
          </h1>

          <p className="mt-6 max-w-xl leading-8 text-gray-600">
            UrbanWear is about finding footwear that feels right and looks great. We bring together everyday essentials and standout styles to help you express yourself with confidence, one step at a time.
          </p>

          <p className="mt-4 max-w-xl leading-8 text-gray-600">
            Whether you're looking for something casual, comfortable or fashionable, UrbanWear makes exploring your next pair simple.
          </p>

          <Link to="/shop" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gray-900 px-8 py-4 font-semibold text-white transition hover:bg-gray-700">
            Explore Collection <ArrowRight size={19} />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl">
          <img src={shoeImage} alt="Footwear featured by UrbanWear" className="h-95 w-full object-cover md:h-125" />
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="bg-white px-5 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-stone-500">Our Approach</p>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">Your style. Your steps.</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We believe the right pair of shoes can complete an outfit and make everyday moments feel a little more confident. That's why UrbanWear brings style, comfort and choice together in one place.
          </p>
        </div>
      </section>

      {/* Brand Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-stone-500">What Matters To Us</p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">The UrbanWear Difference</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map(function (value) {
            return (
              <div key={value.title} className="rounded-2xl border border-stone-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-stone-100 text-gray-800">
                  {value.icon}
                </div>

                <h3 className="text-xl font-semibold">{value.title}</h3>

                <p className="mt-4 leading-7 text-gray-600">{value.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-gray-900 px-5 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-5xl">Find your next favourite pair.</h2>

          <p className="mt-6 leading-7 text-stone-300">
            Explore the UrbanWear collection and discover footwear that matches your everyday style.
          </p>

          <Link to="/shop" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-gray-900 transition hover:bg-stone-200">
            Shop Now <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default About
