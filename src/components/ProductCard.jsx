import { Link } from "react-router";
import { Star } from "lucide-react";

function ProductCard({ product }) {
  const image = product.variants?.find(function (variant) {
    return variant.image;
  })?.image;

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative h-52 overflow-hidden rounded-2xl md:h-72">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-500">
            Image unavailable
          </div>
        )}
      </div>

      <div className="pt-4">
        <p className="text-xs text-gray-500">{product.category_name}</p>

        <h3 className="mt-2 font-semibold leading-6">{product.name}</h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="font-bold">
            KSh {Number(product.price).toLocaleString("en-KE")}
          </p>

          <div className="flex items-center gap-1 text-xs text-[#A58A55]">
            <Star size={14} fill="currentColor" />
            <span>New</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
