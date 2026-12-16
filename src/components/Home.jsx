import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  MessageCircle,
  Star,
} from "lucide-react";
import { getProducts, getCategories } from "../data/api";

const textLink =
  "inline-flex items-center gap-2 font-medium underline underline-offset-4 transition hover:text-[#73766C]";

function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    async function loadHome() {
      try {
        const categoryData = await getCategories();
        const productData = await getProducts();

        setCategories(categoryData);
        setProducts(productData);
      } catch (error) {
        console.error("Could not load homepage data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadHome();
  }, []);

  const featuredProducts = products.slice(0, 8);

  const heroImage = products
    .find(function (product) {
      return product.variants?.some(function (variant) {
        return variant.image;
      });
    })
    ?.variants?.find(function (variant) {
      return variant.image;
    })?.image;

  const whatsappMessage = encodeURIComponent(
    "Hi! Welcome to UrbanWear 👋 I'd like to know more about your collection.",
  );

  const whatsappLink = `https://wa.me/254705762053?text=${whatsappMessage}`;

  return (
    <main className="bg-[#F5F2EB] text-[#222321]">
      <section className="mx-auto grid max-w-350 items-center gap-10 px-5 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:px-10 md:py-16">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#73766C]">
            Welcome to UrbanWear
          </p>

          <h1 className="mt-5 text-balance font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
            Find your perfect step.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-[#5C5F56]">
            Discover footwear that brings comfort, confidence and effortless
            style together. Find the right pair for every step.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 rounded-full bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#41433D]"
            >
              Shop collection <ArrowRight size={18} />
            </Link>

            <Link to="/about" className={textLink}>
              About us
            </Link>
          </div>
        </div>

        <div className="h-96 overflow-hidden rounded-2xl md:h-150">
          {heroImage ? (
            <img
              src={heroImage}
              alt="UrbanWear footwear collection"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#73766C]">
              Discover our footwear collection
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-[#E1D9CB] bg-[#EEE9DF]">
        <div className="mx-auto grid max-w-350 grid-cols-1 gap-6 px-5 py-7 sm:grid-cols-3 md:px-10">
          <div className="flex items-center gap-4">
            <Truck size={25} strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold">Delivery arranged with you</h3>
              <p className="mt-1 text-sm text-[#73766C]">
                Delivery details confirmed on WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck size={25} strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold">Shop with confidence</h3>
              <p className="mt-1 text-sm text-[#73766C]">
                Get help choosing your perfect pair.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MessageCircle size={25} strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold">Easy WhatsApp ordering</h3>
              <p className="mt-1 text-sm text-[#73766C]">
                Speak to us directly about your order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-350 px-5 py-16 md:px-10 md:py-20">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
              Find your style
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Shop by category
            </h2>
          </div>

          <Link to="/shop" className={textLink}>
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-[#73766C]">
            Loading categories...
          </p>
        ) : categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {categories.map(function (category) {
              return (
                <Link key={category.id} to="/shop" className="group">
                  <div className="aspect-square overflow-hidden rounded-2xl">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#73766C]">
                        {category.name}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{category.name}</h3>
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="py-10 text-center text-[#73766C]">
            No categories available yet.
          </p>
        )}
      </section>

      <section className="bg-[#EEE9DF] py-16 md:py-20">
        <div className="mx-auto max-w-350 px-5 md:px-10">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
                Our collection
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl">
                Find your next favourite.
              </h2>
              <p className="mt-3 max-w-lg text-[#5C5F56]">
                Explore footwear selected for everyday comfort and style.
              </p>
            </div>

            <Link to="/shop" className={`${textLink} hidden sm:inline-flex`}>
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <p className="py-10 text-center text-[#73766C]">
              Loading products...
            </p>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {featuredProducts.map(function (product) {
                const image = product.variants?.find(function (variant) {
                  return variant.image;
                })?.image;

                return (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="group"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                      {image ? (
                        <img
                          src={image}
                          alt={product.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-[#73766C]">
                          Image unavailable
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-sm text-[#73766C]">
                      {product.category_name}
                    </p>

                    <h3 className="mt-1 font-semibold">{product.name}</h3>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="font-semibold">
                        KSh {Number(product.price).toLocaleString("en-KE")}
                      </p>
                      <span className="text-xs text-[#73766C]">
                        View product
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="py-10 text-center text-[#73766C]">
              Products will appear here once added.
            </p>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#222321] px-7 py-4 font-semibold text-white"
            >
              View all products <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-350 items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div className="overflow-hidden rounded-3xl">
          {heroImage ? (
            <img
              src={heroImage}
              alt="Discover footwear at UrbanWear"
              className="aspect-[5/4] h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[5/4] items-center justify-center text-[#73766C]">
              UrbanWear
            </div>
          )}
        </div>

        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#73766C]">
            More than just footwear
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Every step deserves the right pair.
          </h2>

          <p className="mt-5 leading-8 text-[#5C5F56]">
            At UrbanWear, we believe the right shoes bring together comfort,
            confidence and personal style. Whether you're looking for something
            casual or something special, explore our collection and find a pair
            that feels right.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#222321] px-7 py-4 font-semibold transition hover:bg-[#222321] hover:text-white"
          >
            Discover UrbanWear <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-[#222321] px-5 py-16 text-center text-white md:py-20">
        <Star size={25} className="mx-auto text-[#D8CDBB]" />

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl md:text-5xl">
          Ready to find your perfect pair?
        </h2>

        <p className="mx-auto mt-5 max-w-lg leading-7 text-[#D8D8D0]">
          Browse our collection or talk to us directly. We're happy to help you
          find the right fit.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/shop"
            className="rounded-full bg-[#F5F2EB] px-8 py-4 font-semibold text-[#222321] transition hover:bg-white"
          >
            Explore the shop
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/40 px-8 py-4 font-semibold transition hover:bg-white hover:text-[#222321]"
          >
            Chat with us
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
