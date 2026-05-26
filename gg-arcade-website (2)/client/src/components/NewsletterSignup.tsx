import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Mail, Loader2 } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");

  const subscribeMutation = trpc.newsletter.subscribe.useMutation({
    onSuccess: () => {
      toast.success("Thanks for subscribing!");
      setEmail("");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to subscribe");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    await subscribeMutation.mutateAsync({ email });
  };

  return (
    <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-600 rounded-lg p-8">
      <div className="max-w-2xl mx-auto text-center">
        <Mail className="w-12 h-12 mx-auto mb-4 text-purple-400" />
        <h3 className="text-2xl font-bold mb-2 text-white">Stay Updated</h3>
        <p className="text-gray-300 mb-6">
          Get the latest news, special offers, and exclusive arcade cabinet designs delivered to your inbox.
        </p>
        
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-800 border-gray-700 flex-1"
          />
          <Button
            type="submit"
            disabled={subscribeMutation.isPending}
            className="bg-purple-600 hover:bg-purple-700"
          >
            {subscribeMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              "Subscribe"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
