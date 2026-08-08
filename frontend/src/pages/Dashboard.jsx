import { useEffect, useState } from "react";
import { useSession } from "../context/SessionContext";
import Navbar from "../components/Navbar";

function Dashboard() {
  const { session } = useSession();

  const [timeSpent, setTimeSpent] = useState(session.timeSpent);

  // Track time spent on the website
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calculate abandonment risk
  const calculateRisk = () => {
    let score = 0;

    if (session.cartAdditions > 0) {
      score += 25;
    }

    if (session.checkoutStarted) {
      score += 25;
    }

    if (session.paymentFailed) {
      score += 30;
    }

    if (timeSpent > 60) {
      score += 10;
    }

    if (session.productsViewed > 5) {
      score += 10;
    }

    return Math.min(score, 100);
  };

  const riskScore = calculateRisk();

  let riskLevel = "Low";
  let riskMessage = "Customer appears likely to complete the purchase.";

  if (riskScore >= 70) {
    riskLevel = "High";
    riskMessage =
      "Customer is at high risk of abandoning the cart. Immediate action recommended.";
  } else if (riskScore >= 40) {
    riskLevel = "Medium";
    riskMessage =
      "Customer shows some signs of hesitation. Consider offering assistance.";
  }

  const getRiskColor = () => {
    if (riskScore >= 70) return "text-red-600";
    if (riskScore >= 40) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <>
      <Navbar />

      <div className="p-8 bg-gray-50 min-h-screen">

        {/* HEADER */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            📊 AI Cart Rescue Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Real-time customer behavior and abandonment analysis
          </p>
        </div>

        {/* METRICS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Products Viewed */}

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">
              Products Viewed
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {session.productsViewed}
            </h2>

            <p className="text-blue-600 mt-2">
              👀 Customer activity
            </p>
          </div>

          {/* Cart Additions */}

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">
              Cart Additions
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {session.cartAdditions}
            </h2>

            <p className="text-blue-600 mt-2">
              🛒 Products added
            </p>
          </div>

          {/* Checkout */}

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">
              Checkout Started
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {session.checkoutStarted ? "Yes" : "No"}
            </h2>

            <p className="text-purple-600 mt-2">
              💳 Checkout activity
            </p>
          </div>

          {/* Payment Failure */}

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">
              Payment Failures
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {session.paymentFailed ? 1 : 0}
            </h2>

            <p className="text-red-600 mt-2">
              ❌ Failed payments
            </p>
          </div>

        </div>

        {/* RISK SECTION */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          {/* RISK SCORE */}

          <div className="bg-white shadow rounded-xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              ⚠️ Abandonment Risk
            </h2>

            <div className="flex items-center gap-8">

              <div className="w-40 h-40 rounded-full border-8 border-gray-200 flex items-center justify-center">

                <div className="text-center">
                  <p className={`text-4xl font-bold ${getRiskColor()}`}>
                    {riskScore}%
                  </p>

                  <p className="text-gray-500">
                    Risk
                  </p>
                </div>

              </div>

              <div>

                <h3 className={`text-2xl font-bold ${getRiskColor()}`}>
                  {riskLevel} Risk
                </h3>

                <p className="text-gray-600 mt-3">
                  {riskMessage}
                </p>

              </div>

            </div>

          </div>

          {/* SESSION ACTIVITY */}

          <div className="bg-white shadow rounded-xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              🕒 Session Activity
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Time Spent
                </span>

                <span className="font-bold">
                  {timeSpent} seconds
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Products Viewed
                </span>

                <span className="font-bold">
                  {session.productsViewed}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Cart Additions
                </span>

                <span className="font-bold">
                  {session.cartAdditions}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Checkout
                </span>

                <span className="font-bold">
                  {session.checkoutStarted ? "Started" : "Not Started"}
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* AI RECOMMENDATION */}

        <div className="bg-white shadow rounded-xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            🤖 AI Cart Rescue Recommendation
          </h2>

          {riskScore >= 70 ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">

              <h3 className="text-xl font-bold text-red-700">
                🚨 Immediate Intervention Recommended
              </h3>

              <p className="text-gray-700 mt-2">
                The customer has a high probability of abandoning the
                purchase. Consider showing a limited-time incentive,
                payment assistance, or checkout reminder.
              </p>

              <button className="bg-red-600 text-white px-6 py-3 rounded-lg mt-4">
                Trigger Rescue Action
              </button>

            </div>
          ) : riskScore >= 40 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">

              <h3 className="text-xl font-bold text-yellow-700">
                ⚠️ Customer Hesitation Detected
              </h3>

              <p className="text-gray-700 mt-2">
                The customer may need additional reassurance before
                completing the purchase.
              </p>

              <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg mt-4">
                Offer Assistance
              </button>

            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">

              <h3 className="text-xl font-bold text-green-700">
                ✅ Customer Appears Engaged
              </h3>

              <p className="text-gray-700 mt-2">
                No strong abandonment signals have been detected yet.
                Continue monitoring the session.
              </p>

            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default Dashboard;