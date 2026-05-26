import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Truck, Loader2, MapPin } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function ShippingEstimator() {
  const [zipCode, setZipCode] = useState("");
  const [shippingResult, setShippingResult] = useState<{
    cost: number;
    distance: number;
    isLocalDelivery: boolean;
  } | null>(null);

  const calculateShipping = trpc.shipping.calculateShipping.useMutation({
    onSuccess: (data) => {
      setShippingResult(data);
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  const handleCalculate = () => {
    if (zipCode.trim().length < 5) {
      alert("Please enter a valid ZIP code");
      return;
    }
    calculateShipping.mutate({ zipCode: zipCode.trim() });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculate();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-gray-300">
        <Truck className="w-5 h-5 text-purple-400" />
        <span className="font-medium">Estimate Shipping</span>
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
          onClick={handleCalculate}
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

      {shippingResult && (
        <Card className="bg-gray-800/50 border-purple-600/30">
          <CardContent className="p-4 space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-300">
                    {shippingResult.isLocalDelivery
                      ? "Local Delivery"
                      : `Shipping to ${zipCode}`}
                  </span>
                  <span className="text-lg font-bold text-green-400">
                    ${shippingResult.cost.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Distance: {Math.round(shippingResult.distance)} miles from Lynchburg, VA
                </p>
                {shippingResult.isLocalDelivery && (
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
        Enter your ZIP code to see estimated shipping cost. Final cost will be calculated at
        checkout.
      </p>
    </div>
  );
}
