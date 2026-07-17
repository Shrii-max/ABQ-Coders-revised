import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shirt } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAuth } from "@/context/AuthContext";

const getErrorMessage = (err) =>
  err?.response?.data?.message || "Something went wrong. Please try again.";

export default function VerifyOTPPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const { authAPI, setUser, setAccessToken } = useAuth();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(30);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = window.setTimeout(() => {
      setCooldown((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const handleOTPChange = (value) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is missing. Please sign up again.");
      navigate("/auth");
      return;
    }

    if (otp.length !== 6) {
      toast.error("Please enter the 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const res = await authAPI.verifyOTP(email, otp);
      const { accessToken, user } = res.data;

     setAccessToken(accessToken);
localStorage.setItem("accessToken", accessToken);
setUser(user);

      toast.success(res.data?.message || "Email verified successfully");
      navigate("/dashboard");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      toast.error("Email is missing. Please sign up again.");
      navigate("/auth");
      return;
    }

    setResending(true);

    try {
      const res = await authAPI.resendOTP(email);

      toast.success(res.data?.message || "New OTP sent to your email");
      setCooldown(30);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setResending(false);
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
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2 text-center">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  Verify your email
                </h1>
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit OTP sent to {email || "your email"}.
                </p>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="otp" className="text-center">
                  One-time password
                </Label>
                <InputOTP
                  id="otp"
                  maxLength={6}
                  value={otp}
                  onChange={handleOTPChange}
                  containerClassName="justify-center"
                  disabled={loading}
                >
                  <InputOTPGroup>
                    {[0, 1, 2, 3, 4, 5].map((index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button type="submit" disabled={loading || otp.length !== 6} className="w-full rounded-xl">
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>
            </form>

            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                disabled={resending || cooldown > 0}
                className="w-full rounded-xl"
                onClick={handleResend}
              >
                {cooldown > 0
                  ? `Resend OTP (${cooldown}s)`
                  : resending
                    ? "Sending..."
                    : "Resend OTP"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
