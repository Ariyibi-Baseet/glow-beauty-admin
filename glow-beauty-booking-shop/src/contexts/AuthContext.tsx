import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface User {
  id: string;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  country?: string;
  postCode?: string;
  address?: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string; user?: User }>;
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phoneNumber?: string,
    country?: string,
    postCode?: string,
    address?: string,
    county?: string
  ) => Promise<{ success: boolean; errors?: string[] }>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  forgotPassword: (
    email: string
  ) => Promise<{ success: boolean; message: string; url: string }>; // ✅ add this
  resetPassword: (
    token: string,
    newPassword: string
  ) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Get API base URL from environment (Vite uses import.meta.env)
  // const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Signup using API endpoint
  const signup = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    phoneNumber?: string,
    country?: string,
    postCode?: string,
    address?: string,
    county?: string
  ): Promise<{ success: boolean; errors?: string[] }> => {
    try {
      const payload = {
        email,
        password,
        first_name: firstName,
        last_name: lastName,
        address,
        country,
        phone_number: phoneNumber,
        county,
        zip_code: postCode,
      };

      const response = await fetch(
        "https://oreoluwapoilarocoop.com.ng/api_rec/api/signup.php",
        {
          method: "POST", // Change to "GET" if API requires GET
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify(payload),
        }
      );

      let data: any;

      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        return { success: false, errors: [`Invalid JSON response: ${text}`] };
      }

      // Handle HTTP-Level Errors

      if (!response.ok || data.success === false) {
        const apiErrors = [];
        if (Array.isArray(data.errors)) apiErrors.push(...data.errors);
        if (data.message) apiErrors.push(data.message);
        console.log("Data Message:", data.error);
        // console.log("API Errors during signup:", apiErrors);
        if (apiErrors.length === 0)
          apiErrors.push(data.error || "Signup failed");
        // pass this error message back to Signup page
        return {
          success: false,
          errors: apiErrors,
        };
      }

      // Handle Application-Level Errors From API Response
      // if (!data.success) {
      //   const apiErrors = Array.isArray(data.errors)
      //     ? data.errors
      //     : [data.message || "Signup failed"];
      //   return { success: false, errors: apiErrors };
      // }

      // Success
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        errors: [err.message || "Network error during signup"],
      };
    }
  };

  // Optionally update login to use API endpoint if available
  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string; user?: User }> => {
    try {
      const payload = { email, password };

      const response = await fetch(
        "https://oreoluwapoilarocoop.com.ng/api_rec/api/login.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify(payload),
        }
      );

      let data: any;

      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        return {
          success: false,
          message: `Invalid JSON response: ${text}`,
        };
      }

      // console.log("Login API response:", data);

      // Handle network or HTTP-level errors
      if (!data.token || !data.user) {
        return {
          success: false,
          message: data?.error || `Login failed (${response.status})`,
        };
      }

      // Handle backend-level errors
      // if (!data.success) {
      //   return {
      //     success: false,
      //     message: data.message,
      //   };
      // }

      const userData: User = {
        id: data.user?.id || "",
        email: data.user?.email || email,
        name: data.user?.name,
        firstName: data.user?.first_name,
        lastName: data.user?.last_name,
        phoneNumber: data.user?.phone_number,
        country: data.user?.country,
        postCode: data.user?.zip_code,
        address: data.user?.address,
        role: data.user?.role || "user",
      };

      // Save user in localStorage and state
      localStorage.setItem("currentUser", JSON.stringify(userData));
      // save token to session storage
      sessionStorage.setItem("authToken", data.token);

      setUser(userData);

      return {
        success: true,
        message: data.message || "Login successful",
        user: userData,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || "Network error during login",
      };
    }
  };

  // Forgot Password
  const forgotPassword = async (
    email: string
  ): Promise<{ success: boolean; message: string; url: string }> => {
    try {
      const response = await fetch(
        "https://oreoluwapoilarocoop.com.ng/api_rec/api/request_password_reset.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify({ email }),
        }
      );

      let data: any;

      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        return {
          success: false,
          message: `Invalid response: ${text}`,
          url: data.url,
        };
      }

      if (!response.ok) {
        return {
          success: false,
          message: data?.error || `Error: ${response.statusText}`,
          url: data.url,
        };
      }

      return {
        success: true,
        message: data?.message || "Reset link sent! Check your email.",
        url: data.url,
      };
    } catch (err: any) {
      return {
        success: false,
        message: err.message || "Network error during password reset",
        url: "",
      };
    }
  };

  // Reset Password
  const resetPassword = async (
    token: string,
    newPassword: string
  ): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch(
        "https://oreoluwapoilarocoop.com.ng/api_rec/api/reset_password.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify({ token, password: newPassword }),
        }
      );

      let data: any;

      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        return { success: false, message: `Invalid JSON response: ${text}` };
      }

      if (!response.ok) {
        return {
          success: false,
          message: data?.error || `Error: ${response.statusText}`,
        };
      }

      return {
        success: true,
        message: data?.message || "Password reset successful!",
      };
    } catch (err: any) {
      return {
        success: false,
        message: err.message || "Network error during password reset",
      };
    }
  };

  //   // ...existing localStorage login logic...
  //   const users = JSON.parse(localStorage.getItem("users") || "[]");
  //   const foundUser = users.find(
  //     (u: any) => u.email === email && u.password === password
  //   );

  //   if (foundUser) {
  //     const { password: _, ...userWithoutPassword } = foundUser;
  //     setUser(userWithoutPassword);
  //     localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
  //     return true;
  //   }
  //   return false;
  // };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("authToken");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
