import { createContext, useContext, useState } from "react";

const SessionContext = createContext();

export function SessionProvider({ children }) {
  const [session, setSession] = useState({
    productsViewed: 0,
    cartAdditions: 0,
    checkoutStarted: false,
    paymentFailed: false,
    timeSpent: 0,
    lastActivity: Date.now(),
  });

  const trackProductView = () => {
    setSession((prev) => ({
      ...prev,
      productsViewed: prev.productsViewed + 1,
      lastActivity: Date.now(),
    }));
  };

  const trackCartAddition = () => {
    setSession((prev) => ({
      ...prev,
      cartAdditions: prev.cartAdditions + 1,
      lastActivity: Date.now(),
    }));
  };

  const trackCheckoutStart = () => {
    setSession((prev) => ({
      ...prev,
      checkoutStarted: true,
      lastActivity: Date.now(),
    }));
  };

  const trackPaymentFailure = () => {
    setSession((prev) => ({
      ...prev,
      paymentFailed: true,
      lastActivity: Date.now(),
    }));
  };

  const updateTimeSpent = (seconds) => {
    setSession((prev) => ({
      ...prev,
      timeSpent: seconds,
      lastActivity: Date.now(),
    }));
  };

  return (
    <SessionContext.Provider
      value={{
        session,
        trackProductView,
        trackCartAddition,
        trackCheckoutStart,
        trackPaymentFailure,
        updateTimeSpent,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}