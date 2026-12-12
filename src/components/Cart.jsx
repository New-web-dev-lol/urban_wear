
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'

function Cart() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('urbanwear-cart')) || []
  )

  function increaseQuantity(index) {
    const updatedCart = cartItems.map(function (item, i) {
      if (i === index) {
        return { ...item, quantity: item.quantity + 1 }
      }

      return item
    })

    setCartItems(updatedCart)
    localStorage.setItem('urbanwear-cart', JSON.stringify(updatedCart))
  }

  function decreaseQuantity(index) {
    const updatedCart = cartItems.map(function (item, i) {
      if (i === index && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 }
      }

      return item
    })

    setCartItems(updatedCart)
    localStorage.setItem('urbanwear-cart', JSON.stringify(updatedCart))
  }

  function removeItem(index) {
    const updatedCart = cartItems.filter(function (item, i) {
      return i !== index
    })

    setCartItems(updatedCart)
    localStorage.setItem('urbanwear-cart', JSON.stringify(updatedCart))
  }

  let total = 0

  cartItems.forEach(function (item) {
    total = total + item.price * item.quantity
  })

  return (
    <main className="min-h-screen bg-[#F5F2EB] px-5 py-14 text-[#222321] md:px-10">
      <div className="mx-auto max-w-350">

        <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
          Your selection
        </p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Shopping Cart
        </h1>

        <p className="mt-3 text-gray-500">
          {cartItems.length} item(s) in your cart
        </p>

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div className="mt-10 rounded-3xl bg-white px-6 py-20 text-center">
            <ShoppingBag size={55} className="mx-auto text-[#A5AD91]" />

            <h2 className="mt-6 text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-3 text-gray-500">
              You haven't added any shoes yet.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#222321] px-7 py-4 font-semibold text-white"
            >
              <ArrowLeft size={18} /> Continue Shopping
            </Link>
          </div>

        ) : (

          /* Cart With Items */
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map(function (item, index) {
                return (
                  <div
                    key={index}
                    className="flex flex-col gap-5 rounded-2xl bg-white p-5 sm:flex-row"
                  >

                    <div className="flex h-40 items-center justify-center rounded-xl bg-[#E7E1D7] sm:w-40">
                      <ShoppingBag size={45} className="text-[#222321]/30" />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">

                      <div>
                        <h2 className="text-lg font-bold">{item.name}</h2>

                        <p className="mt-2 text-sm text-gray-500">
                          Colour: {item.color}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Size: {item.size}
                        </p>

                        <p className="mt-3 font-semibold">
                          KSh {item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between">

                        {/* Quantity */}
                        <div className="flex items-center gap-4 rounded-lg border px-3 py-2">
                          <button onClick={function () { decreaseQuantity(index) }}>
                            <Minus size={16} />
                          </button>

                          <span>{item.quantity}</span>

                          <button onClick={function () { increaseQuantity(index) }}>
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={function () { removeItem(index) }}
                          className="flex items-center gap-2 text-sm text-red-600"
                        >
                          <Trash2 size={17} /> Remove
                        </button>

                      </div>
                    </div>
                  </div>
                )
              })}

            </div>

            {/* Order Summary */}
            <div className="rounded-2xl bg-white p-6">

              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="mt-6 flex justify-between text-sm">
                <span>Subtotal</span>
                <span>KSh {total.toLocaleString()}</span>
              </div>

              <div className="mt-4 flex justify-between text-sm text-gray-500">
                <span>Delivery</span>
                <span>Calculated later</span>
              </div>

              <div className="my-6 border-t" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>KSh {total.toLocaleString()}</span>
              </div>

              <button
                disabled
                className="mt-7 w-full cursor-not-allowed rounded-xl bg-gray-300 px-6 py-4 font-semibold text-gray-600"
              >
                Checkout coming soon
              </button>

              <Link to="/shop" className="mt-5 block text-center text-sm font-semibold text-[#73766C]">
                Continue Shopping
              </Link>

            </div>
          </div>
        )}

      </div>
    </main>
  )
}

export default Cart
