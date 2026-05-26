import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useEffect } from "react";
import { Mail, Phone, MapPin, Facebook, Youtube, Instagram, Twitter } from "lucide-react";

const quoteRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  cabinetType: z.enum(["2-player", "4-player", "unsure"]),
  message: z.string().min(10, "Please provide more details about your project"),
  budget: z.string().optional(),

});

type QuoteRequestForm = z.infer<typeof quoteRequestSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { data: user } = trpc.auth.me.useQuery();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<QuoteRequestForm>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      cabinetType: "unsure",
    },
  });

  const cabinetType = watch("cabinetType");

  // Auto-populate form if user is logged in
  useEffect(() => {
    document.title = "Contact Us | GuseEffect(() => {G Arcade";
    if (user?.email) {
      setValue("email", user.email);
    }
    if (user?.name) {
      setValue("name", user.name);
    }
  }, [user, setValue]);

  const submitQuoteMutation = trpc.quotes.submitRequest.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Quote request submitted successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to submit request: ${error.message}`);
    },
  });

  const onSubmit = (data: QuoteRequestForm) => {
    submitQuoteMutation.mutate(data);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
        <Navigation />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg p-12 border-2 border-purple-600/30">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">Thank You!</h1>
              <p className="text-xl text-purple-200 mb-8">
                We've received your quote request and will get back to you within 24-48 hours.
              </p>
              <Button
                onClick={() => window.location.href = "/"}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Return to Home
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      <Navigation />
      
      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Request a Quote</h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Tell us about your dream arcade cabinet and we'll provide a custom quote tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-lg p-8 border-2 border-purple-600/30 sticky top-4">
              <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <p className="text-purple-200">greg@arcadessistant.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Phone</h3>
                    <a href="tel:+14342786393" className="text-purple-200 hover:text-purple-400 transition-colors">(434) 278-6393</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Location</h3>
                    <p className="text-purple-200">Serving the USA</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-purple-600/30">
                <h3 className="text-white font-semibold mb-3">What to Expect</h3>
                <ul className="space-y-2 text-purple-200 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Response within 24-48 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Detailed custom quote</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Design consultation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>No obligation to purchase</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-8 border-t border-purple-600/30">
                <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                <div className="space-y-4">
                  <a
                    href="https://www.facebook.com/profile.php?id=61566961193169"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-purple-200 hover:text-purple-400 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                      <Facebook size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Facebook</div>
                      <div className="text-sm">Latest builds & updates</div>
                    </div>
                  </a>

                  <a
                    href="https://www.youtube.com/@gandgarcade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-purple-200 hover:text-purple-400 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                      <Youtube size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">YouTube</div>
                      <div className="text-sm">Build videos & demos</div>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/gandgarcade/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-purple-200 hover:text-purple-400 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                      <Instagram size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Instagram</div>
                      <div className="text-sm">Behind the scenes</div>
                    </div>
                  </a>

                  <a
                    href="https://x.com/GregFer74191697"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-purple-200 hover:text-purple-400 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                      <Twitter size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Twitter/X</div>
                      <div className="text-sm">Quick updates</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Request Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900/50 rounded-lg p-8 border-2 border-purple-600/30">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="text-white">Name *</Label>
                  <Input
                    id="name"
                    {...register("name")}
                    className="bg-gray-800 border-purple-600/30 text-white mt-2"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-white">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="bg-gray-800 border-purple-600/30 text-white mt-2"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="text-white">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="bg-gray-800 border-purple-600/30 text-white mt-2"
                    placeholder="(434) 278-6393"
                  />
                </div>

                {/* Cabinet Type */}
                <div>
                  <Label className="text-white mb-3 block">Cabinet Type *</Label>
                  <RadioGroup
                    value={cabinetType}
                    onValueChange={(value) => setValue("cabinetType", value as any)}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="2-player" id="2-player" className="peer sr-only" />
                      <Label
                        htmlFor="2-player"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-purple-600/30 bg-gray-800 p-4 hover:bg-gray-700 peer-data-[state=checked]:border-purple-600 peer-data-[state=checked]:bg-purple-900/30 cursor-pointer transition-all"
                      >
                        <span className="text-white font-semibold">2-Player</span>
                        <span className="text-purple-200 text-sm mt-1">Standard cabinet</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="4-player" id="4-player" className="peer sr-only" />
                      <Label
                        htmlFor="4-player"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-purple-600/30 bg-gray-800 p-4 hover:bg-gray-700 peer-data-[state=checked]:border-purple-600 peer-data-[state=checked]:bg-purple-900/30 cursor-pointer transition-all"
                      >
                        <span className="text-white font-semibold">4-Player</span>
                        <span className="text-purple-200 text-sm mt-1">Party cabinet</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="unsure" id="unsure" className="peer sr-only" />
                      <Label
                        htmlFor="unsure"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-purple-600/30 bg-gray-800 p-4 hover:bg-gray-700 peer-data-[state=checked]:border-purple-600 peer-data-[state=checked]:bg-purple-900/30 cursor-pointer transition-all"
                      >
                        <span className="text-white font-semibold">Not Sure</span>
                        <span className="text-purple-200 text-sm mt-1">Need guidance</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Budget */}
                <div>
                  <Label htmlFor="budget" className="text-white">Budget Range (Optional)</Label>
                  <Select onValueChange={(value) => setValue("budget", value)}>
                    <SelectTrigger className="bg-gray-800 border-purple-600/30 text-white mt-2">
                      <SelectValue placeholder="Select your budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-3000">Under $3,000</SelectItem>
                      <SelectItem value="3000-5000">$3,000 - $5,000</SelectItem>
                      <SelectItem value="5000-7000">$5,000 - $7,000</SelectItem>
                      <SelectItem value="over-7000">Over $7,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div>
                  <Label htmlFor="message" className="text-white">Project Details *</Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    className="bg-gray-800 border-purple-600/30 text-white mt-2 min-h-[150px]"
                    placeholder="Tell us about your dream arcade cabinet... What games do you want to play? Any specific themes or features? Any questions?"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={submitQuoteMutation.isPending}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 text-lg"
                >
                  {submitQuoteMutation.isPending ? "Submitting..." : "Request Quote"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-purple-600/30 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-purple-200">
          <p>&copy; 2026 G&G Arcade. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
