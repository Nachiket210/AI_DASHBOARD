import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("cookieengineer25@gmail.com");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const userData = {
        name: "John Doe",
        email,
        role: "Admin"
      };
      onLogin(userData);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[linear-gradient(to_bottom_right,#1a1a2e,#c53030)] text-foreground">
      <div className="text-center absolute top-12">
        <div className="inline-flex items-center px-4 py-1 rounded-md bg-white shadow text-lg font-bold text-[#2C3E50]">
          CMS <span className="ml-1 text-red-600">—</span>
        </div>
        <h1 className="mt-6 text-3xl font-semibold">CMS Surveillance Platform</h1>
        <p className="text-sm mt-2 text-gray-300">
          Secure access to CMS surveillance management system
        </p>
      </div>

      <Card className="w-full max-w-md mt-48">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome to CMS</CardTitle>
          <CardDescription>
            Sign in to your CMS surveillance account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-[36px] text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <Button type="submit" className="w-full bg-[#2C3E50]" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In to CMS"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-500">
            Demo credentials: Any email and password will work
          </div>
        </CardContent>
      </Card>

      <footer className="absolute bottom-6 text-xs text-gray-400">
        CMS Surveillance Management Platform <br />
        © 2024 CMS. All rights reserved
      </footer>
    </div>
  );
}
