import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { LogIn, Gamepad2 } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/trpc/auth.me");
        const data = await response.json();
        if (data.result?.data) {
          // User is already logged in, redirect to home
          setLocation("/");
        }
      } catch (error) {
        // User not logged in, show login page
        console.log("User not authenticated");
      }
    };
    checkAuth();
  }, [setLocation]);

  const handleLogin = () => {
    // Use the existing OAuth flow but with custom branding
    const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
    const appId = import.meta.env.VITE_APP_ID;
    const redirectUri = `${window.location.origin}/api/oauth/callback`;
    const state = btoa(redirectUri);

    const url = new URL(`${oauthPortalUrl}/app-auth`);
    url.searchParams.set("appId", appId);
    url.searchParams.set("redirectUri", redirectUri);
    url.searchParams.set("state", state);
    url.searchParams.set("type", "signIn");

    window.location.href = url.toString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 border-b border-purple-500/20 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img 
                src="/gg-arcade-logo.png" 
                alt="G&G Arcade Logo" 
                className="h-12 w-12 object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                G&G ARCADE
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-md bg-slate-800/50 border-purple-500/20 p-8 mt-20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="bg-purple-500/20 rounded-full p-4">
              <Gamepad2 className="w-12 h-12 text-purple-400" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-3">
            Welcome to G&G Arcade
          </h1>
          
          <p className="text-slate-300 text-lg">
            Sign in to access your account
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <Button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-6 text-lg"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Sign In
          </Button>
        </div>

        <div className="border-t border-slate-700 pt-6">
          <h2 className="text-white font-semibold mb-3">Why sign in?</h2>
          <ul className="text-slate-300 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span>Track your custom cabinet orders</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span>Save and share your cabinet designs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span>Get faster quote responses</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span>Access your order history and updates</span>
            </li>
          </ul>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-700 text-center">
          <p className="text-slate-400 text-sm">
            Don't need an account?{" "}
            <Link href="/" className="text-purple-400 hover:underline">
              Continue browsing
            </Link>
          </p>
        </div>
      </Card>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 py-6 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} G&G Arcade. All rights reserved.</p>
      </div>
    </div>
  );
}
