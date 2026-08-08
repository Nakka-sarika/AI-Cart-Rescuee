import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 0 : 0;

  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <>
        <Navbar />

        <div className="p-10 text-center">
          <h1 className="text-4xl font-bold">
            Shopping Cart 🛒
          </h1>

          <p className="text-gray-500 mt-6 text-lg">
            Your cart is empty.
          </p>

          <button
            onClick={() => navigate("/home")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6"
          >
            Continue Shopping
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart 🛒
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CART PRODUCTS */}
          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow p-5 flex items-center gap-6"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-contain"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-blue-600 text-lg font-bold mt-2">
                    ₹ {item.price.toLocaleString()}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-4 mt-4">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 px-4 py-2 rounded-lg"
                    >
                      −
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 px-4 py-2 rounded-lg"
                    >
                      +
                    </button>

                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 mt-3"
                  >
                    Remove
                  </button>

                </div>

                {/* ITEM TOTAL */}
                <div className="text-right">

                  <p className="text-gray-500">
                    Subtotal
                  </p>

                  <p className="text-xl font-bold">
                    ₹{" "}
                    {(item.price * item.quantity).toLocaleString()}
                  </p>

                </div>

              </div>
            ))}

            <button
              onClick={clearCart}
              className="border border-red-500 text-red-500 px-5 py-2 rounded-lg"
            >
              Clear Cart
            </button>

          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white rounded-xl shadow p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Total Items</span>
              <span className="font-bold">
                {totalItems}
              </span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span>
                ₹ {subtotal.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Delivery</span>
              <span className="text-green-600">
                FREE
              </span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-blue-600">
                ₹ {total.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-blue-600 text-white py-4 rounded-lg mt-6 hover:bg-blue-700"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate("/home")}
              className="w-full border py-3 rounded-lg mt-3"
            >
              Continue Shopping
            </button>

          </div>

        </div>
      </div>
    </>
  );
}

export default Cart;