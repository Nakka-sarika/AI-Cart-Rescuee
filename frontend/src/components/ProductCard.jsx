import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { useSession } from "../context/SessionContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  const {
    trackCartAddition,
    trackProductView,
  } = useSession();

  return (

    <div className="bg-white shadow-lg rounded-xl p-4">

      {/* Product Image */}

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-contain"
        onLoad={trackProductView}
      />

      {/* Product Name */}

      <h2 className="text-xl font-bold mt-4">
        {product.name}
      </h2>

      {/* Rating */}

      <p className="text-yellow-500 font-semibold mt-2">
        ⭐ {product.rating}
      </p>

      {/* Category */}

      <p className="text-gray-600 mt-1">
        {product.category}
      </p>

      {/* Price */}

      <p className="text-blue-700 text-2xl font-bold mt-2">
        ₹ {product.price.toLocaleString()}
      </p>

      {/* Wishlist */}

      <button
        className="w-full mt-4 border border-pink-500 text-pink-500 rounded-lg p-2 hover:bg-pink-100 transition"
      >
        ❤️ Wishlist
      </button>

      {/* Add To Cart */}

      <button
        className="bg-blue-600 text-white w-full mt-3 p-3 rounded-lg hover:bg-blue-700 transition"

        onClick={() => {

          addToCart(product);

          trackCartAddition();

        }}
      >
        🛒 Add To Cart
      </button>

    </div>

  );
}

export default ProductCard;