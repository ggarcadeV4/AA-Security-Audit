import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { useEffect } from "react";

export default function ContactForm() {
  const { data: user } = trpc.auth.me.useQuery();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Auto-populate form if user is logged in
  useEffect(() => {
    if (user?.email && !formData.email) {
      setFormData(prev => ({
        ...prev,
        email: user.email || "",
        name: user.name || prev.name,
      }));
    }
  }, [user, formData.email]);

  const submitInquiryMutation = trpc.inquiry.submit.useMutation({
    onSuccess: () => {
      toast.success("Message sent! We'll get back to you soon.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    },
    onError: (error) => {
      toast.error("Failed to send message: " + error.message);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    await submitInquiryMutation.mutateAsync(formData);
  };

  return (
    <Card className="bg-gray-900 border-purple-600">
      <CardHeader>
        <CardTitle className="text-2xl text-purple-400">Get in Touch</CardTitle>
        <CardDescription className="text-gray-400">
          Have questions or want a custom quote? Send us a message!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="contact-name">Name *</Label>
            <Input
              id="contact-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-gray-800 border-gray-700"
            />
          </div>
          
          <div>
            <Label htmlFor="contact-email">Email *</Label>
            <Input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-gray-800 border-gray-700"
            />
          </div>
          
          <div>
            <Label htmlFor="contact-phone">Phone Number</Label>
            <Input
              id="contact-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-gray-800 border-gray-700"
            />
          </div>
          
          <div>
            <Label htmlFor="contact-message">Message *</Label>
            <Textarea
              id="contact-message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={5}
              placeholder="Tell us about your dream arcade cabinet..."
              className="bg-gray-800 border-gray-700"
            />
          </div>

          <Button
            type="submit"
            disabled={submitInquiryMutation.isPending}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            {submitInquiryMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </>
            )}
          </Button>
          <p className="text-center text-sm text-muted-foreground mt-3">We typically respond within 24–48 hours.</p>
        </form>
      </CardContent>
    </Card>
  );
}
