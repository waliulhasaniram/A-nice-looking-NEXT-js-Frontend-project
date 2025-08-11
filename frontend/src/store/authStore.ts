import { create } from "zustand";
import Cookies from "js-cookie";

interface User {
    id: string;
    email: string;
    username: string;
    role: string;
}

interface AuthState {
    accessToken: string | null;
    isLoggedIn: boolean;
    isLoading: boolean;
    LoggedInUser: User | null; // Changed to null instead of empty object
    API_URL: string | undefined;

    storeAccessToken: (token: string) => void; // Only accept string
    getUserData: () => Promise<void>;
    logout: () => void; // Fixed typo
}

const useAuthStore = create<AuthState>((set, get) => ({
    API_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
    accessToken: null,
    LoggedInUser: null, // Initialize as null
    isLoggedIn: false,
    isLoading: false,
   
    storeAccessToken: (token) => {
        // Get current hostname for domain setting
        const domain = window.location.hostname;
        const isLocalhost = domain === 'localhost';
        
        // Set cookie with proper domain handling
        Cookies.set("accessToken", token, {
            sameSite: 'strict',
            expires: 7,
            path: '/',
            secure: !isLocalhost,
            domain: isLocalhost ? undefined : domain
        });
        
        // Verify cookie was set
        // console.log("Cookie after set:", Cookies.get("accessToken"));
        
        set({ 
            accessToken: token, 
            isLoggedIn: true,
            isLoading: true 
        });
        
        // Fetch user data after setting token
        get().getUserData();
    },
    
    getUserData: async () => {
        try {
            // Always get token directly from cookies
            const token = Cookies.get("accessToken");
            if (!token) {
                console.log("No access token found");
            }
            
            const response = await fetch(`/api/user`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
            });
            
            if (response.ok) {
                const data = await response.json();
                set({
                    LoggedInUser: data?.data, 
                    isLoading: false,
                    isLoggedIn: true
                });
            } else {
                // Handle invalid token
                set({ 
                    LoggedInUser: null, 
                    isLoggedIn: false, 
                    isLoading: false 
                });
                Cookies.remove("accessToken");
            }
        } catch (error) {
            console.error("Failed to fetch user data:", error);
            set({ 
                LoggedInUser: null, 
                isLoggedIn: false, 
                isLoading: false 
            });
        }
    },
    
    logout: async() => {
        try {
            await fetch(`/api/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${Cookies.get("accessToken")}`
                },
            });
        } catch (error) {
            console.error("Logout API error:", error);
        } finally {
            // Always clear client-side state
            const domain = window.location.hostname;
            const isLocalhost = domain === 'localhost';
            
            Cookies.remove("accessToken", {
                path: '/',
                domain: isLocalhost ? undefined : domain
            });
            
            set({ 
                accessToken: null, 
                isLoggedIn: false, 
                LoggedInUser: null,
                isLoading: false 
            });
        }
    },
}));

export default useAuthStore;