import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Search, Package, DollarSign, User, MapPin, Calendar, Clock } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import AddProgressUpdate from "@/components/AddProgressUpdate";
import OrderProgressTimeline from "@/components/OrderProgressTimeline";

type OrderStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export default function AdminOrders() {
  const { user, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const { data: orders, isLoading, refetch } = trpc.admin.getAllOrders.useQuery(undefined, {
    enabled: user?.role === "admin",
  });

  const updateStatusMutation = trpc.admin.updateOrderStatus.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Card className="max-w-md bg-gray-900 border-red-500">
          <CardHeader>
            <CardTitle className="text-red-500">Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">You must be an admin to access this page.</p>
            <Button onClick={() => setLocation("/")} className="w-full">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filteredOrders = orders?.filter((order) => {
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toString().includes(searchQuery);

    const matchesStatus = statusFilter === "all" || order.orderStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500";
      case "confirmed":
        return "bg-blue-500/20 text-blue-500 border-blue-500";
      case "in_progress":
        return "bg-purple-500/20 text-purple-500 border-purple-500";
      case "completed":
        return "bg-green-500/20 text-green-500 border-green-500";
      case "cancelled":
        return "bg-red-500/20 text-red-500 border-red-500";
      default:
        return "bg-gray-500/20 text-gray-500 border-gray-500";
    }
  };

  const getPaymentStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case "paid":
        return "bg-green-500/20 text-green-500 border-green-500";
      case "pending":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500";
      case "failed":
        return "bg-red-500/20 text-red-500 border-red-500";
      case "refunded":
        return "bg-gray-500/20 text-gray-500 border-gray-500";
      default:
        return "bg-gray-500/20 text-gray-500 border-gray-500";
    }
  };

  const handleStatusUpdate = async (orderId: number, newStatus: OrderStatus) => {
    await updateStatusMutation.mutateAsync({
      orderId,
      status: newStatus,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-purple-500 mb-2">Order Management</h1>
          <p className="text-gray-400">View and manage all cabinet orders</p>
        </div>

        {/* Filters */}
        <Card className="bg-gray-900 border-gray-800 mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search by order ID, customer name, or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48 bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">
              Orders ({filteredOrders?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
              </div>
            ) : filteredOrders && filteredOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-800 hover:bg-gray-800/50">
                      <TableHead className="text-gray-400">Order ID</TableHead>
                      <TableHead className="text-gray-400">Customer</TableHead>
                      <TableHead className="text-gray-400">Cabinet</TableHead>
                      <TableHead className="text-gray-400">Total</TableHead>
                      <TableHead className="text-gray-400">Payment</TableHead>
                      <TableHead className="text-gray-400">Status</TableHead>
                      <TableHead className="text-gray-400">Date</TableHead>
                      <TableHead className="text-gray-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow
                        key={order.id}
                        className="border-gray-800 hover:bg-gray-800/50 cursor-pointer"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <TableCell className="font-mono text-purple-400">
                          #{order.id}
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-white">{order.customerName}</div>
                            <div className="text-sm text-gray-500">{order.customerEmail}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-300">
                          {order.cabinetType === "2-player" ? "2-Player" : "4-Player"}
                          {order.hasComputer && " + PC"}
                        </TableCell>
                        <TableCell className="font-semibold text-white">
                          ${parseFloat(order.totalPrice).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge className={getPaymentStatusColor(order.paymentStatus)}>
                            {order.paymentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={order.orderStatus}
                            onValueChange={(value) =>
                              handleStatusUpdate(order.id, value as OrderStatus)
                            }
                          >
                            <SelectTrigger
                              className={`w-36 border ${getStatusColor(order.orderStatus)}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="in_progress">In Progress</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-gray-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOrder(order);
                            }}
                            className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
                          >
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <p className="text-gray-500">No orders found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Detail Dialog */}
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl text-purple-500">
                Order #{selectedOrder?.id}
              </DialogTitle>
            </DialogHeader>

            {selectedOrder && (
              <div className="space-y-6">
                {/* Customer Information */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Customer Information</h3>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Name:</span>
                      <span className="font-medium">{selectedOrder.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Email:</span>
                      <span className="font-medium">{selectedOrder.customerEmail}</span>
                    </div>
                    {selectedOrder.customerPhone && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Phone:</span>
                        <span className="font-medium">{selectedOrder.customerPhone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Cabinet Configuration */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Cabinet Configuration</h3>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Type:</span>
                      <span className="font-medium">
                        {selectedOrder.cabinetType === "2-player" ? "2-Player" : "4-Player"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Computer:</span>
                      <span className="font-medium">
                        {selectedOrder.hasComputer ? "Included" : "Not Included"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Buttons:</span>
                      <span className="font-medium">
                        {selectedOrder.buttonType === "led" ? "LED Light-Up" : "Standard"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Custom Artwork:</span>
                      <span className="font-medium">
                        {selectedOrder.hasCustomArtwork ? "Yes" : "No"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Light Guns:</span>
                      <span className="font-medium">
                        {selectedOrder.hasLightGuns ? "Yes" : "No"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">RGB Trackball:</span>
                      <span className="font-medium">
                        {selectedOrder.hasRgbTrackball ? "Yes" : "No"}
                      </span>
                    </div>
                    {selectedOrder.artworkNotes && (
                      <div className="pt-2 border-t border-gray-700">
                        <span className="text-gray-400 block mb-1">Artwork Notes:</span>
                        <p className="text-sm">{selectedOrder.artworkNotes}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Pricing</h3>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Base Price:</span>
                      <span className="font-medium">
                        ${parseFloat(selectedOrder.basePrice).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Shipping:</span>
                      <span className="font-medium">
                        ${parseFloat(selectedOrder.shippingCost).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-700">
                      <span className="text-lg font-semibold">Total:</span>
                      <span className="text-lg font-semibold text-purple-400">
                        ${parseFloat(selectedOrder.totalPrice).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Shipping Address</h3>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <p>{selectedOrder.shippingAddress}</p>
                    <p>
                      {selectedOrder.shippingCity}, {selectedOrder.shippingState}{" "}
                      {selectedOrder.shippingZipCode}
                    </p>
                    {selectedOrder.shippingDistance && (
                      <p className="text-sm text-gray-400 mt-2">
                        Distance: {selectedOrder.shippingDistance} miles
                      </p>
                    )}
                  </div>
                </div>

                {/* Order Status */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Order Status</h3>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Payment Status:</span>
                      <Badge className={getPaymentStatusColor(selectedOrder.paymentStatus)}>
                        {selectedOrder.paymentStatus}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Order Status:</span>
                      <Badge className={getStatusColor(selectedOrder.orderStatus)}>
                        {selectedOrder.orderStatus.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Order Date:</span>
                      <span className="font-medium">
                        {new Date(selectedOrder.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {selectedOrder.stripePaymentIntentId && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Payment ID:</span>
                        <span className="font-mono text-sm text-gray-500">
                          {selectedOrder.stripePaymentIntentId}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Progress Timeline */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-purple-500" />
                    <h3 className="text-lg font-semibold">Progress Timeline</h3>
                  </div>
                  <OrderProgressTimeline orderId={selectedOrder.id} />
                </div>

                {/* Add Progress Update */}
                <AddProgressUpdate orderId={selectedOrder.id} onSuccess={() => refetch()} />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
