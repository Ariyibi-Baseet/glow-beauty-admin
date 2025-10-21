import { useState, useEffect } from "react";
import {
  useNavigate,
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ResetPassword = () => {
  // const [email, setEmail] = useState("");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  // add state for token and confirm password
  // const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const [confirmPassword, setConfirmPassword] = useState("");

  // useEffect(() => {
  //   const params = new URLSearchParams(location.search);
  //   const tokenFromUrl = params.get("token");
  //   if (tokenFromUrl) {
  //     setToken(tokenFromUrl);
  //   } else {
  //     toast.error("Invalid or missing reset token");
  //     navigate("/forgot-password");
  //   }
  // }, [location, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!token) {
      toast.error("Invalid or missing reset token.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://oreoluwapoilarocoop.com.ng/api_rec/api/reset_password.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password }),
        }
      );

      const data = await response.json();
      setLoading(false);

      if (response.ok && data.success) {
        toast.success("Password has been reset successfully!");
        // Optionally redirect to login page
        navigate("/");
      } else {
        toast.error(data.message || "Failed to reset password.");
      }
    } catch (error) {
      setLoading(false);
      toast.error("An error occurred. Please try again.");
    }

    // const result = await resetPassword(token, password);

    // if (result.success) {
    //   toast.success(result.message);
    //   setTimeout(() => navigate("/login"), 4000);
    // } else {
    //   toast.error(result.message);
    // }

    // if (login(email, password)) {
    //   toast.success("Login successful!");
    //   navigate("/");
    // } else {
    //   toast.error("Invalid email or password");
    // }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Reset Password</CardTitle>
            {/* <CardDescription>
              Enter the email address associated with your account
            </CardDescription> */}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div> */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Reset Password
              </Button>
              <p className="text-sm text-center text-muted-foreground">
                <Link to="/" className="text-primary hover:underline">
                  Login
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default ResetPassword;
