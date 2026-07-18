import { Link } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff, Shirt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { communities } from "@/mocks/communities";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [tab, setTab] = useState("signup");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { authAPI, setUser, setAccessToken } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    community: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCommunityChange = (value) => {
    setFormData({
      ...formData,
      community: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (tab === "signup") {
        await authAPI.signup({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });

        toast.success("OTP sent to your email. Please verify to continue.");
        navigate("/verify-otp", { state: { email: formData.email } });
      } else {


        const res = await authAPI.login({
          email: loginData.email,
          password: loginData.password,
        });

        const { accessToken, user } = res.data;

        setAccessToken(accessToken);
localStorage.setItem("accessToken", accessToken);
setUser(user);

        toast.success("Logged in successfully");
        navigate("/dashboard");
      }
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex h-16 items-center border-b border-border px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Shirt className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">CircleRack</span>
        </Link>
      </div>

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md rounded-2xl border-border bg-card shadow-soft">
          <CardContent className="p-6 sm:p-8">
            <Tabs value={tab} onValueChange={setTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-muted">
                <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Log in</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg data-[state=active]:bg-card data-[state=active]:text-foreground">Sign up</TabsTrigger>
              </TabsList>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <TabsContent value="signup" className="mt-0 space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Maya Chen" className="rounded-xl border-border bg-background" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="rounded-xl border-border bg-background" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="community">Location / Community</Label>
                    <Select value={formData.community} onValueChange={handleCommunityChange}>
                      <SelectTrigger className="rounded-xl border-border bg-background"><SelectValue placeholder="Select your community" /></SelectTrigger>
                      <SelectContent>
                        {communities.map((c) => (<SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                <TabsContent value="login" className="mt-0 space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input id="login-email" name="email" type="email" value={loginData.email} onChange={handleLoginChange} placeholder="you@example.com" className="rounded-xl border-border bg-background" />
                  </div>
                </TabsContent>

                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={tab === "login" ? loginData.password : formData.password}
                      onChange={tab === "login" ? handleLoginChange : handleChange}
                      placeholder="••••••••"
                      className="rounded-xl border-border bg-background pr-10"
                    />
                    <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" disabled={loading} className="w-full rounded-xl">
                  {loading
                    ? tab === "login"
                      ? "Logging in..."
                      : "Creating account..."
                    : tab === "login"
                      ? "Log in"
                      : "Create account"}
                </Button>
              </form>
            </Tabs>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with</span></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button variant="outline" className="rounded-xl" type="button" onClick={() => window.location.href = "http://localhost:5000/api/auth/google"}>Google</Button>
                <Button variant="outline" className="rounded-xl" type="button" onClick={() => toast("Apple sign-in stub")}>Apple</Button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              By continuing, you agree to our{" "}
              <button className="text-primary hover:underline" onClick={() => toast("Terms stub")}>Terms</button>{" "}and{" "}
              <button className="text-primary hover:underline" onClick={() => toast("Privacy stub")}>Privacy Policy</button>.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
