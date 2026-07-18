import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function AuthSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setAccessToken, setUser, authAPI } = useAuth();

  useEffect(() => {
    const token = searchParams.get("token");
    
    if (!token) {
      toast.error("Authentication failed. No token received.");
      navigate("/auth", { replace: true });
      return;
    }

    const completeLogin = async () => {
      try {
        // Save token so axios interceptor can pick it up
        setAccessToken(token);
        localStorage.setItem("accessToken", token);
        
        // Fetch the authenticated user using existing API function
        const res = await authAPI.getMe();
        setUser(res.data.user);
        
        toast.success("Logged in with Google successfully");
        navigate("/dashboard", { replace: true });
      } catch (err) {
        toast.error("Failed to fetch user profile.");
        navigate("/auth", { replace: true });
      }
    };

    completeLogin();
  }, [searchParams, navigate, setAccessToken, setUser, authAPI]);

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="animate-pulse text-muted-foreground font-medium flex items-center gap-2">
        <div className="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        Completing Google login...
      </div>
    </div>
  );
}
