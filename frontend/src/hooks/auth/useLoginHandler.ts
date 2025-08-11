import { useState } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

interface LoginData {
  email: string;
  password: string;
}

export const useLoginHandler = () => {
  const router = useRouter();
  const { storeAccessToken } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${FRONTEND_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(loginData),
      });
      if (response.ok) {
        const data = await response.json();
        // console.log("API Response Structure:", data.data.data); // Add for debugging

        if (data?.data.data.accessToken) {
          storeAccessToken(data.data.data.accessToken); // Changed from data.data.accessToken
          router.push("/");
        } else {
          setError("Access token missing in response");
          console.error("Expected accessToken in:", data);
        }
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Login failed");
        console.error("Login failed:", errorData);
      }
    } catch (err) {
      setError("Network error. Please try again.");
      console.error("Login error:", err);
    } finally {
      setIsSubmitting(false);
      setLoginData({ email: "", password: "" });
    }
  };

  return {
    loginData,
    error,
    isSubmitting,
    handleInputChange,
    handleSubmit,
  };
};
