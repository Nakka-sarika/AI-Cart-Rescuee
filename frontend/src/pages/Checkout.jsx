import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import Navbar from "../components/Navbar";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const {
    trackCheckoutStart,
    trackPaymentFailure,
  } = useSession();

  const [paymentMethod, setPaymentMethod] = useState("card");

  const [paymentDetails, setPaymentDetails] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upi: "",
  });

  useEffect(() => {
    trackCheckoutStart();
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    // Simulate payment failure
    const paymentFailed = Math.random() < 0.2;

    if (paymentFailed) {
      trackPaymentFailure();

      alert(
        "❌ Payment failed. Please check your payment details and try again."
      );

      return;
    }

    alert("✅ Payment Successful! 🎉");

    clearCart();

    navigate("/home");
  };

  if (cart.length === 0) {
    return (
      <>
        <Navbar />

        <div className="p-10 text-center">
          <h1 className="text-3xl font-bold">
            No items to checkout
          </h1>

          <button
            onClick={() => navigate("/home")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700"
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
          💳 Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* PAYMENT DETAILS */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Payment Details
            </h2>

            {/* PAYMENT METHOD */}

            <div className="space-y-3 mb-6">

              <label className="flex gap-3 items-center">
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />
                💳 Credit / Debit Card
              </label>

              <label className="flex gap-3 items-center">
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />
                📱 UPI
              </label>

              <label className="flex gap-3 items-center">
                <input
                  type="radio"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />
                💵 Cash on Delivery
              </label>

            </div>

            <form onSubmit={handlePayment}>

              {/* CARD */}

              {paymentMethod === "card" && (
                <div className="space-y-4">

                  <input
                    type="text"
                    name="name"
                    placeholder="Card Holder Name"
                    value={paymentDetails.name}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded-lg"
                  />

                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    value={paymentDetails.cardNumber}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded-lg"
                  />

                  <div className="grid grid-cols-2 gap-4">

                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={paymentDetails.expiry}
                      onChange={handleChange}
                      required
                      className="border p-3 rounded-lg"
                    />

                    <input
                      type="password"
                      name="cvv"
                      placeholder="CVV"
                      value={paymentDetails.cvv}
                      onChange={handleChange}
                      required
                      className="border p-3 rounded-lg"
                    />

                  </div>

                </div>
              )}

              {/* UPI */}

              {paymentMethod === "upi" && (
                <input
                  type="text"
                  name="upi"
                  placeholder="Enter UPI ID"
                  value={paymentDetails.upi}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              )}

              {/* COD */}

              {paymentMethod === "cod" && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  You will pay when your order is delivered.
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-lg mt-6 hover:bg-blue-700"
              >
                Pay ₹ {total.toLocaleString()}
              </button>

            </form>

          </div>

          {/* ORDER SUMMARY */}

          <div className="bg-white shadow rounded-xl p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-4"
              >

                <div>
                  <p className="font-semibold">
                    {item.name}
                  </p>

                  <p className="text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ₹ {(item.price * item.quantity).toLocaleString()}
                </p>

              </div>
            ))}

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">

              <span>Total</span>

              <span className="text-blue-600">
                ₹ {total.toLocaleString()}
              </span>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Checkout;