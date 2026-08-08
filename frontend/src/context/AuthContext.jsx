import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return {
        success: false,
        message: "No account found. Please sign up first.",
      };
    }

    const parsedUser = JSON.parse(savedUser);

    if (
      parsedUser.email === email &&
      parsedUser.password === password
    ) {
      setUser(parsedUser);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(parsedUser)
      );

      return {
        success: true,
        message: "Login successful",
      };
    }

    return {
      success: false,
      message: "Invalid email or password",
    };
  };

  const signup = (name, email, password) => {
    const newUser = {
      name,
      email,
      password,
    };

    // Save account permanently in browser
    localStorage.setItem("user", JSON.stringify(newUser));

    setUser(newUser);

    return {
      success: true,
      message: "Account created successfully",
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}