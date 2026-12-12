import { Link } from "react-router";
import logo from "../assets/images/Urbanwear2.png";

function Footer() {
  return (
    <footer className="bg-[#222321] text-white">
      <div className="mx-auto grid max-w-350 gap-10 px-5 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="inline-block">
            <img
              src={logo}
              alt="UrbanWear"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <p className="max-w-xs text-sm leading-7 text-gray-400">
            Everyday footwear. Effortless confidence. Find your style and take
            every step comfortably.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-5 font-semibold">Explore</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="hover:text-[#A5AD91]">
              Home
            </Link>
            <Link to="/shop" className="hover:text-[#A5AD91]">
              Shop
            </Link>
            <Link to="/categories" className="hover:text-[#A5AD91]">
              Categories
            </Link>
            <Link to="/about" className="hover:text-[#A5AD91]">
              About us
            </Link>
          </div>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="mb-5 font-semibold">Customer care</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/contact" className="hover:text-[#A5AD91]">
              Contact us
            </Link>
            <Link to="/faq" className="hover:text-[#A5AD91]">
              FAQs
            </Link>
            <Link to="/shipping" className="hover:text-[#A5AD91]">
              Delivery information
            </Link>
            <Link to="/returns" className="hover:text-[#A5AD91]">
              Returns
            </Link>
          </div>
        </div>

        {/* Brand Message */}
        <div>
          <h3 className="mb-5 font-semibold">Your style. Your steps.</h3>

          <p className="text-sm leading-7 text-gray-400">
            From everyday essentials to statement footwear, discover shoes made
            for every occasion.
          </p>

          <Link
            to="/shop"
            className="mt-5 inline-flex rounded-full bg-[#A5AD91] px-6 py-3 text-sm font-semibold text-[#222321] transition hover:bg-[#BBC3A9]"
          >
            Explore collection
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-gray-500 md:flex-row md:px-10">
          <p>© {new Date().getFullYear()} UrbanWear. All rights reserved.</p>
          <p>Designed for every step.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
