import { useState, useContext, useEffect } from "react";
import { Link, useParams } from "react-router";
import { Minus, Plus } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { getProduct } from "../data/api";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222321]";

function ProductDetail() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", isError: false });

  useEffect(
    function () {
      async function loadProduct() {
        setLoading(true);

        try {
          const data = await getProduct(id);

          setProduct(data);

          if (data.variants.length > 0) {
            setColor(data.variants[0].color);
            setSize(data.variants[0].size);
          }
        } catch (error) {
          setProduct(null);
        } finally {
          setLoading(false);
        }
      }

      loadProduct();
      window.scrollTo(0, 0);
    },
    [id],
  );

  const colors =
    product?.variants?.filter(function (variant, index, variants) {
      return (
        variants.findIndex(function (item) {
          return item.color === variant.color;
        }) === index
      );
    }) || [];

  const availableSizes =
    product?.variants?.filter(function (variant) {
      return variant.color === color;
    }) || [];

  const selectedVariant = availableSizes.find(function (variant) {
    return String(variant.size) === String(size);
  });

  function handleColorChange(newColor) {
    setColor(newColor);

    const firstVariant = product.variants.find(function (variant) {
      return variant.color === newColor;
    });

    setSize(firstVariant ? firstVariant.size : "");
    setQuantity(1);
    setMessage({ text: "", isError: false });
  }

  function handleAddToCart() {
    if (!selectedVariant) {
      setMessage({ text: "Please select a colour and size.", isError: true });
      return;
    }

    if (selectedVariant.stock < quantity) {
      setMessage({ text: "Not enough stock available.", isError: true });
      return;
    }

    addToCart({
      id: selectedVariant.id,
      variantId: selectedVariant.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      color: selectedVariant.color,
      size: selectedVariant.size,
      image: selectedVariant.image,
      quantity: quantity,
    });

    setMessage({ text: "Added to your cart.", isError: false });
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] px-5 py-20 text-center">
        Loading product...
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] px-5 py-20 text-center text-[#222321]">
        <h1 className="font-serif text-3xl">Product not found</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block underline underline-offset-4"
        >
          Back to shop
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] px-5 py-10 text-[#222321] md:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/shop"
          className={`mb-8 inline-block text-sm text-[#5C5F56] underline underline-offset-4 hover:text-[#222321] ${focusRing}`}
        >
          Back to shop
        </Link>

        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-20">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl lg:aspect-[4/5]">
            {selectedVariant?.image ? (
              <img
                src={selectedVariant.image}
                alt={`${product.name} ${color}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <p className="text-sm text-[#73766C]">Image unavailable</p>
            )}
          </div>

          <div className="max-w-xl py-2 lg:py-8">
            <p className="text-sm uppercase tracking-widest text-[#73766C]">
              {product.category_name}
            </p>

            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-2xl font-semibold">
              KSh {Number(product.price).toLocaleString("en-KE")}
            </p>

            {product.description && (
              <p className="mt-6 max-w-lg leading-8 text-[#5C5F56]">
                {product.description}
              </p>
            )}

            <div className="mt-10 border-t border-[#D8CDBB] pt-7">
              <h2 className="font-semibold">Colour: {color}</h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {colors.map(function (item) {
                  return (
                    <button
                      key={item.color}
                      type="button"
                      onClick={function () {
                        handleColorChange(item.color);
                      }}
                      aria-pressed={color === item.color}
                      className={`rounded-full border px-5 py-3 transition ${focusRing} ${
                        color === item.color
                          ? "border-[#222321] bg-[#222321] text-white"
                          : "border-[#D8CDBB] hover:border-[#222321]"
                      }`}
                    >
                      {item.color}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-9">
              <h2 className="font-semibold">Select your size</h2>

              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {availableSizes.map(function (variant) {
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={variant.stock <= 0}
                      onClick={function () {
                        setSize(variant.size);
                        setQuantity(1);
                        setMessage({ text: "", isError: false });
                      }}
                      aria-pressed={String(size) === String(variant.size)}
                      className={`rounded-xl border py-3 transition ${focusRing} ${
                        String(size) === String(variant.size)
                          ? "border-[#222321] bg-[#222321] text-white"
                          : "border-[#D8CDBB] hover:border-[#222321]"
                      } disabled:cursor-not-allowed disabled:opacity-30`}
                    >
                      {variant.size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-9">
              <h2 className="font-semibold">Quantity</h2>

              <div className="mt-4 flex w-fit items-center rounded-full border border-[#D8CDBB]">
                <button
                  type="button"
                  onClick={function () {
                    setQuantity(Math.max(1, quantity - 1));
                  }}
                  aria-label="Decrease quantity"
                  className={`flex size-12 items-center justify-center rounded-full ${focusRing}`}
                >
                  <Minus size={17} />
                </button>

                <span className="w-10 text-center" aria-live="polite">
                  {quantity}
                </span>

                <button
                  type="button"
                  disabled={
                    !selectedVariant || quantity >= selectedVariant.stock
                  }
                  onClick={function () {
                    setQuantity(quantity + 1);
                  }}
                  aria-label="Increase quantity"
                  className={`flex size-12 items-center justify-center rounded-full ${focusRing} disabled:opacity-30`}
                >
                  <Plus size={17} />
                </button>
              </div>

              <p className="mt-3 text-sm text-[#73766C]">
                {selectedVariant
                  ? `${selectedVariant.stock} available in stock`
                  : "Select a size"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!selectedVariant || selectedVariant.stock <= 0}
              className={`mt-10 w-full rounded-full bg-[#222321] px-8 py-5 font-semibold text-white transition hover:bg-[#41433D] disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
            >
              Add to cart
            </button>

            <p
              role="status"
              className={`mt-4 min-h-6 text-center text-sm ${
                message.isError ? "text-[#9B2C2C]" : "text-[#5C5F56]"
              }`}
            >
              {message.text}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;
