import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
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

// Add a reusable country list (code + display name + dial code)
const countryList = [
  { code: "US", name: "United States", dial_code: "+1" },
  { code: "CA", name: "Canada", dial_code: "+1" },
  { code: "GB", name: "United Kingdom", dial_code: "+44" },
  { code: "AU", name: "Australia", dial_code: "+61" },
  { code: "IN", name: "India", dial_code: "+91" },
  // ...add more countries as needed...
];

const Signup = () => {
  // first name state
  const [firstName, setFirstName] = useState("");
  // Last name state
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  // phone number state
  const [phoneNumber, setPhoneNumber] = useState("");
  // country state
  const [country, setCountry] = useState("US");
  // const [phoneCode, setPhoneCode] = useState(
  //   countryList.find((c) => c.code === "US")?.dial_code ?? ""
  // );
  // post code state
  const [postCode, setPostCode] = useState("");
  // address state
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  // useEffect(() => {
  //   const c = countryList.find((item) => item.code === country);
  //   if (c) setPhoneCode(c.dial_code);
  // }, [country]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    // result from AuthContext signup function
    const result = await signup(
      email,
      password,
      firstName,
      lastName,
      phoneNumber,
      country,
      postCode,
      address
    );

    if (result.success) {
      toast.success("Account created! Please login.");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
      // navigate("/login");
    } else {
      // Loop through errors and show toast for each
      result.errors?.forEach((err) => toast.error(err));
    }

    if (!result.success) {
      if (result.errors && result.errors.length > 0) {
        result.errors.forEach((err) => toast.error(err));
      } else {
        toast.error("Signup failed. Please try again.");
      }
    }

    // if (
    //   signup(
    //     email,
    //     password,
    //     firstName,
    //     lastName,
    //     phoneNumber,
    //     country,
    //     postCode,
    //     address
    //   )
    // ) {
    //   toast.success("Account created! Please login.");
    //   // navigate("/login");
    // } else {
    //   toast.error("Email already exists");
    // }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign Up</CardTitle>
            <CardDescription>
              Create a new account to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                {/* Add  */}
                <Label htmlFor="name">First Name</Label>
                <Input
                  id="fname"
                  type="text"
                  placeholder="John Doe"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Last Name</Label>
                <Input
                  id="lname"
                  type="text"
                  placeholder="John Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Use email with "admin" for admin access
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+00 000 000 00"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
                {/* <div className="flex">
                  <select
                    id="phone-code"
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                    className="w-32 rounded-l-md border px-3 py-2 bg-white"
                  >
                    {countryList.map((c) => (
                      <option key={c.code} value={c.dial_code}>
                        {c.name} {c.dial_code}
                      </option>
                    ))}
                  </select>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="000 000 0000"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    className="rounded-l-none flex-1"
                  />
                </div> */}
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                  className="block w-full rounded-md border px-3 py-2"
                  style={{ outline: "outline" }}
                >
                  {countryList.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="post-code">Post Code / Zip Code</Label>
                <Input
                  id="post-code"
                  type="text"
                  placeholder="Post Code / Zip Code"
                  value={postCode}
                  onChange={(e) => setPostCode(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    resize: "none",
                    outline: "none",
                    border: "1px solid #d1d5db",
                    borderRadius: "0.375rem",
                    padding: "0.5rem",
                  }}
                ></textarea>
                {/* <Input
                  id="address"
                  type="text"
                  placeholder="+00 000 000 00"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                /> */}
              </div>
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
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Sign Up
              </Button>
              <p className="text-sm text-center text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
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

export default Signup;
