import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Truck, Loader2, MapPin } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Cart() {
  const { cartItems, isLoading, removeFromCart } = useCart();
  const [zipCode, setZipCode] = useState("");
  const [shippingCost, setShippingCost] = useState<number | null>(null);
  const [shippingDistance, setShippingDistance] = useState<number | null>(null);
  const [isLocalDelivery, setIsLocalDelivery] = useState(false);

  const calculateShipping = trpc.shipping.calculateShipping.useMutation({
    onSuccess: (data) => {
      setShippingCost(data.cost);
      setShippingDistance(data.distance);
      setIsLocalDelivery(data.isLocalDelivery);
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  const handleCalculateShipping = () => {
    if (zipCode.trim().length < 5) {
      alert("Please enter a valid ZIP code");
      return;
    }
    calculateShipping.mutate({ zipCode: zipCode.trim() });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculateShipping();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-purple-500 animate-pulse" />
          <p className="text-gray-400">Loading cart...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-24 h-24 mx-auto mb-6 text-gray-700" />
          <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">
            Configure your dream arcade cabinet to get started!
          </p>
          <Link href="/configure">
            <Button className="bg-purple-600 hover:bg-purple-700">
              Build Your Cabinet
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = cartItems.reduce((sum, item) => sum + parseFloat(item.totalPrice), 0);
  const total = subtotal + (shippingCost || 0);

  return (
    <div className="min-h-screen bg-black text-white py-12">
      <div className="container max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 text-purple-400">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item: any) => (
              <Card key={item.id} className="bg-gray-900 border-purple-600">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-purple-400 mb-2">
                        {item.cabinetType === "2-player" ? "2-Player" : "4-Player"} Cabinet
                      </h3>
                      <div className="space-y-1 text-sm text-gray-400">
                        <p>
                          {item.hasComputer ? "With Computer" : "Without Computer"}
                        </p>
                        <p>
                          {item.buttonType === "led" ? "LED" : "Standard"} Buttons
                        </p>
                        {item.hasCustomArtwork && (
                          <p className="text-pink-400">✓ Custom Artwork</p>
                        )}
                        {item.hasLightGuns && (
                          <p className="text-pink-400">✓ Light Gun System</p>
                        )}
                        {item.hasRgbTrackball && (
                          <p className="text-pink-400">✓ RGB Trackball</p>
                        )}
                        {item.artworkNotes && (
                          <p className="text-xs mt-2 text-gray-500">
                            Artwork notes: {item.artworkNotes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-400 mb-4">
                        ${parseFloat(item.totalPrice).toLocaleString()}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="bg-red-900/20 border-red-600 hover:bg-red-900/40 text-red-400"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-900 border-purple-600 sticky top-4">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-400">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Shipping Estimator */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Truck className="w-5 h-5 text-purple-400" />
                      <span className="font-medium">Estimated Shipping</span>
                    </div>

                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Enter ZIP code"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        onKeyPress={handleKeyPress}
                        maxLength={10}
                        className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                        disabled={calculateShipping.isPending}
                      />
                      <Button
                        onClick={handleCalculateShipping}
                        disabled={calculateShipping.isPending || zipCode.trim().length < 5}
                        className="bg-purple-600 hover:bg-purple-700 whitespace-nowrap"
                      >
                        {calculateShipping.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Calculating...
                          </>
                        ) : (
                          "Calculate"
                        )}
                      </Button>
                    </div>

                    {shippingCost !== null && (
                      <Card className="bg-gray-800/50 border-purple-600/30">
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm text-gray-300">
                                  {isLocalDelivery
                                    ? "Local Delivery"
                                    : `Shipping to ${zipCode}`}
                                </span>
                                <span className="text-lg font-bold text-green-400">
                                  ${shippingCost.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500">
                                Distance: {Math.round(shippingDistance || 0)} miles from Lynchburg, VA
                              </p>
                              {isLocalDelivery && (
                                <p className="text-xs text-purple-400 mt-1">
                                  ✓ Flat rate local delivery within 50 miles
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <p className="text-xs text-gray-500">
                      Enter your ZIP code to see estimated shipping cost. Final pricing will be discussed during consultation.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="border-t border-gray-700 pt-2 mt-2">
                    <div className="flex justify-between text-xl font-bold text-purple-400">
                      <span>Total</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Link href="/consultation">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg py-6">
                    Request Consultation with Greg
                  </Button>
                </Link>

                <Link href="/configure">
                  <Button variant="outline" className="w-full bg-gray-800 border-gray-700">
                    Continue Shopping
                  </Button>
                </Link>

                <div className="text-xs text-gray-400 text-center pt-4 space-y-2">
                  <p className="font-medium">💬 Discuss your custom build with Greg</p>
                  <p>Get personalized pricing, financing options, and delivery details</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
