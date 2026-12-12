
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'

function ProductDetails() {
  const navigate = useNavigate()

  const [color, setColor] = useState('Black')
  const [size, setSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  const product = {
    id: 1,
    name: 'Urban Street Runner',
    price: 4500,
    description: 'A comfortable everyday sneaker designed for effortless style and daily wear.',
    sizes: [39, 40, 41, 42, 43],
  }

  function addToCart() {
    if (size === '') {
      alert('Please select a shoe size.')
      return
    }

    let cart = JSON.parse(localStorage.getItem('urbanwear-cart'))

    if (cart === null) {
      cart = []
    }

    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      color: color,
      size: size,
      quantity: quantity,
    })

    localStorage.setItem('urbanwear-cart', JSON.stringify(cart))

    navigate('/cart')
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] px-5 py-12 text-[#222321] md:px-10">
      <div className="mx-auto max-w-350">

        <Link to="/shop" className="mb-8 inline-flex items-center gap-2 text-sm text-[#73766C]">
          <ArrowLeft size={18} /> Back to Shop
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Shoe Image */}
          <div className="flex min-h-100 items-center justify-center rounded-3xl bg-[#E7E1D7]">
            <ShoppingBag size={100} strokeWidth={1} className="text-[#222321]/30" />
          </div>

          {/* Shoe Information */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
              UrbanWear Collection
            </p>

            <h1 className="mt-4 text-4xl font-bold">{product.name}</h1>

            <p className="mt-5 text-2xl font-semibold">
              KSh {product.price.toLocaleString()}
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              {product.description}
            </p>

            {/* Colour Selection */}
            <div className="mt-8">
              <h2 className="font-semibold">Choose Colour: {color}</h2>

              <div className="mt-4 flex gap-4">
                <button
                  onClick={function () { setColor('Black') }}
                  className="size-10 rounded-full bg-[#222321]"
                  aria-label="Black"
                />

                <button
                  onClick={function () { setColor('Sage') }}
                  className="size-10 rounded-full bg-[#A5AD91]"
                  aria-label="Sage"
                />

                <button
                  onClick={function () { setColor('White') }}
                  className="size-10 rounded-full border bg-white"
                  aria-label="White"
                />
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-8">
              <h2 className="font-semibold">Choose Shoe Size</h2>

              <div className="mt-4 grid grid-cols-5 gap-3">
                {product.sizes.map(function (shoeSize) {
                  return (
                    <button
                      key={shoeSize}
                      onClick={function () { setSize(shoeSize) }}
                      className={`rounded-lg border py-3 ${size === shoeSize ? 'bg-[#222321] text-white' : 'bg-white'}`}
                    >
                      {shoeSize}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <h2 className="font-semibold">Quantity</h2>

              <div className="mt-3 flex w-fit items-center gap-5 rounded-lg border px-4 py-3">
                <button onClick={function () { setQuantity(Math.max(1, quantity - 1)) }}>
                  <Minus size={17} />
                </button>

                <span>{quantity}</span>

                <button onClick={function () { setQuantity(quantity + 1) }}>
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={addToCart}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white hover:bg-[#73766C]"
            >
              <ShoppingBag size={19} /> Add to Cart
            </button>

          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails