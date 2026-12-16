
import { useContext } from "react";
import { Link } from "react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, updateCart } = useContext(CartContext);

  function increaseQuantity(index) {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity += 1;
    updateCart(updatedCart);
  }

  function decreaseQuantity(index) {
    const updatedCart = [...cartItems];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      updateCart(updatedCart);
    }
  }

  function removeItem(index) {
    const updatedCart = cartItems.filter(function (item, i) {
      return i !== index;
    });

    updateCart(updatedCart);
  }

  let total = 0;

  for (let i = 0; i < cartItems.length; i++) {
    total += Number(cartItems[i].price) * cartItems[i].quantity;
  }

  const orderDetails = cartItems
    .map(function (item, index) {
      return `${index + 1}. ${item.name}\n   Colour: ${item.color}\n   Size: ${item.size}\n   Quantity: ${item.quantity}\n   Price: KSh ${Number(item.price).toLocaleString("en-KE")}`;
    })
    .join("\n\n");

  const whatsappMessage = `Hello UrbanWear! 👋 I'd like to place an order.\n\nMY ORDER:\n\n${orderDetails}\n\nTOTAL: KSh ${total.toLocaleString("en-KE")}\n\nPlease confirm availability and delivery charges.\n\nMy delivery details:\nName:\nPhone number:\nLocation and delivery address:\n\nThank you!`;

  const whatsappLink = `https://wa.me/254705762053?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-[#F5F2EB] px-5 py-14 text-[#222321]">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
          Your selection
        </p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">Shopping Cart</h1>

        <p className="mt-3 text-gray-500">
          {cartItems.length} item(s) in your cart
        </p>

        {cartItems.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white px-6 py-20 text-center">
            <ShoppingBag size={55} className="mx-auto text-[#A5AD91]" />

            <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>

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
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {cartItems.map(function (item, index) {
                return (
                  <div
                    key={item.variantId || item.id}
                    className="flex flex-col gap-5 rounded-2xl bg-white p-5 sm:flex-row sm:p-6"
                  >
                    <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-xl sm:h-44 sm:w-44 sm:shrink-0">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={`${item.name} ${item.color}`}
                          className="h-full w-full object-cover"
                        />
                      )}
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
                          KSh {Number(item.price).toLocaleString("en-KE")}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <div className="flex items-center gap-4 rounded-lg border px-3 py-2">
                          <button
                            type="button"
                            onClick={function () {
                              decreaseQuantity(index);
                            }}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            onClick={function () {
                              increaseQuantity(index);
                            }}
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={function () {
                            removeItem(index);
                          }}
                          className="flex items-center gap-2 text-sm text-red-600"
                        >
                          <Trash2 size={17} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="mt-6 flex justify-between text-sm">
                <span>Subtotal</span>
                <span>KSh {total.toLocaleString("en-KE")}</span>
              </div>

              <div className="mt-4 flex justify-between text-sm text-gray-500">
                <span>Delivery</span>
                <span>Confirmed on WhatsApp</span>
              </div>

              <div className="my-6 border-t" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>KSh {total.toLocaleString("en-KE")}</span>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 px-6 py-4 text-center font-semibold text-white transition hover:bg-green-700"
              >
                Order via WhatsApp
              </a>

              <p className="mt-3 text-center text-xs leading-5 text-gray-500">
                Your order details will be sent to UrbanWear on WhatsApp.
              </p>

              <Link
                to="/shop"
                className="mt-5 block text-center text-sm font-semibold text-[#73766C]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
