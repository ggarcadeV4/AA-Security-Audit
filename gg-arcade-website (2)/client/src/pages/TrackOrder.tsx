import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Package, Search, CheckCircle2, Clock, Truck, Wrench, Palette, TestTube, Shield, Box, Home, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { Alert, AlertDescription } from "@/components/ui/alert";

const statusIcons: Record<string, any> = {
  order_confirmed: CheckCircle2,
  design_approved: Palette,
  parts_ordered: Box,
  assembly_started: Wrench,
  artwork_applied: Palette,
  testing: TestTube,
  quality_check: Shield,
  ready_to_ship: Package,
  shipped: Truck,
  delivered: Home,
};

const statusLabels: Record<string, string> = {
  order_confirmed: "Order Confirmed",
  design_approved: "Design Approved",
  parts_ordered: "Parts Ordered",
  assembly_started: "Assembly Started",
  artwork_applied: "Artwork Applied",
  testing: "Testing",
  quality_check: "Quality Check",
  ready_to_ship: "Ready to Ship",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [searchAttempted, setSearchAttempted] = useState(false);

  const { data: orderData, isLoading, refetch } = trpc.order.trackOrder.useQuery(
    { orderNumber },
    { enabled: false }
  );

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim()) return;
    setSearchAttempted(true);
    await refetch();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-background to-background/50">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Order</h1>
              <p className="text-lg text-muted-foreground">
                Enter your order number to see real-time updates on your custom arcade cabinet build.
              </p>
            </div>
          </div>
        </section>

        {/* Search Form */}
        <section className="py-12">
          <div className="container">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Order Lookup</CardTitle>
                <CardDescription>
                  Find your order using the order number from your confirmation email (e.g., GGA-2026-0001).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="orderNumber">Order Number</Label>
                    <Input
                      id="orderNumber"
                      type="text"
                      placeholder="GGA-2026-0001"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Track Order
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Order Not Found */}
            {searchAttempted && !orderData && !isLoading && (
              <div className="max-w-2xl mx-auto mt-8">
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Order not found. Please check your order number and try again. If you continue to have issues, contact us at{" "}
                    <a href="mailto:gregferguson@gandgarcade.net" className="underline">
                      gregferguson@gandgarcade.net
                    </a>
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Order Details */}
            {orderData && (
              <div className="max-w-4xl mx-auto mt-12 space-y-8">
                {/* Order Summary */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Order #{orderData.orderNumber}</CardTitle>
                        <CardDescription>
                          {orderData.cabinetType === "2-player" ? "2-Player" : "4-Player"} Arcade Cabinet
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Status</div>
                        <div className="text-lg font-semibold capitalize">
                          {orderData.orderStatus?.replace("_", " ")}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Customer</div>
                        <div className="font-medium">{orderData.customerName}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Order Date</div>
                        <div className="font-medium">
                          {new Date(orderData.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Total</div>
                        <div className="font-medium text-lg">
                          ${parseFloat(orderData.totalPrice).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Payment</div>
                        <div className="font-medium capitalize">{orderData.paymentStatus}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Configuration</div>
                      <div className="flex flex-wrap gap-2">
                        {orderData.hasComputer && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            Gaming Computer
                          </span>
                        )}
                        {orderData.buttonType === "led" && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            LED Buttons
                          </span>
                        )}
                        {orderData.hasCustomArtwork && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            Custom Artwork
                          </span>
                        )}
                        {orderData.hasLightGuns && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            Light Guns
                          </span>
                        )}
                        {orderData.hasRgbTrackball && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            RGB Trackball
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Progress Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle>Build Progress</CardTitle>
                    <CardDescription>
                      Follow your cabinet's journey from order to delivery
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {orderData.progressUpdates && orderData.progressUpdates.length > 0 ? (
                      <div className="space-y-6">
                        {orderData.progressUpdates.map((update: any, index: number) => {
                          const Icon = statusIcons[update.status] || Clock;
                          const isLatest = index === 0;

                          return (
                            <div key={update.id} className="flex gap-4">
                              <div className="flex flex-col items-center">
                                <div
                                  className={`rounded-full p-2 ${
                                    isLatest
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  <Icon className="h-5 w-5" />
                                </div>
                                {index < orderData.progressUpdates.length - 1 && (
                                  <div className="w-0.5 h-full min-h-[40px] bg-border mt-2" />
                                )}
                              </div>
                              <div className="flex-1 pb-6">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h3 className="font-semibold">{update.title}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {update.description}
                                    </p>
                                    {update.estimatedCompletionDate && (
                                      <p className="text-sm text-muted-foreground mt-1">
                                        Estimated completion:{" "}
                                        {new Date(update.estimatedCompletionDate).toLocaleDateString()}
                                      </p>
                                    )}
                                  </div>
                                  <div className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                                    {new Date(update.createdAt).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>Build progress updates will appear here once production begins.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Build Photos */}
                {orderData.photos && orderData.photos.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Build Photos</CardTitle>
                      <CardDescription>
                        See your cabinet taking shape
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {orderData.photos.map((photo: any) => (
                          <div key={photo.id} className="space-y-2">
                            <img
                              src={photo.photoUrl}
                              alt={photo.caption || "Build progress photo"}
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            {photo.caption && (
                              <p className="text-sm text-muted-foreground">{photo.caption}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Contact Support */}
                <Card>
                  <CardHeader>
                    <CardTitle>Questions?</CardTitle>
                    <CardDescription>
                      We're here to help with any questions about your order
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      If you have any questions about your order or need to make changes, please contact us:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button variant="outline" asChild className="flex-1">
                        <a href="mailto:gregferguson@gandgarcade.net">
                          Email Support
                        </a>
                      </Button>
                      <Button variant="outline" asChild className="flex-1">
                        <Link href="/contact">Contact Form</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
