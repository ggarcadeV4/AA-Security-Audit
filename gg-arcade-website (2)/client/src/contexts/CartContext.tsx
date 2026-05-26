import { createContext, useContext, ReactNode } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import type { CabinetConfiguration } from "@shared/cabinet";

interface CartContextType {
  cartItems: any[];
  isLoading: boolean;
  addToCart: (config: CabinetConfiguration, pricing: { basePrice: number; total: number }) => Promise<void>;
  removeFromCart: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refetch: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const utils = trpc.useUtils();
  // Only fetch cart items if user is authenticated (enabled: false disables the query)
  // This prevents authentication errors on public pages like Gallery
  const { data: cartItems = [], isLoading, refetch } = trpc.cart.getItems.useQuery(undefined, {
    retry: false,
    enabled: false, // Disable automatic fetching - cart is no longer used since we moved to consultation model
  });

  const addItemMutation = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      utils.cart.getItems.invalidate();
      toast.success("Added to cart!");
    },
    onError: (error) => {
      toast.error("Failed to add to cart: " + error.message);
    },
  });

  const removeItemMutation = trpc.cart.removeItem.useMutation({
    onSuccess: () => {
      utils.cart.getItems.invalidate();
      toast.success("Removed from cart");
    },
    onError: (error) => {
      toast.error("Failed to remove item: " + error.message);
    },
  });

  const clearCartMutation = trpc.cart.clearCart.useMutation({
    onSuccess: () => {
      utils.cart.getItems.invalidate();
      toast.success("Cart cleared");
    },
  });

  const addToCart = async (config: CabinetConfiguration, pricing: { basePrice: number; total: number }) => {
    await addItemMutation.mutateAsync({
      cabinetType: config.cabinetType,
      hasComputer: config.hasComputer,
      buttonType: config.buttonType,
      hasCustomArtwork: config.hasCustomArtwork,
      hasLightGuns: config.hasLightGuns,
      hasRgbTrackball: config.hasRgbTrackball,
      artworkNotes: config.artworkNotes,
      basePrice: pricing.basePrice,
      totalPrice: pricing.total,
    });
  };

  const removeFromCart = async (itemId: number) => {
    await removeItemMutation.mutateAsync({ itemId });
  };

  const clearCart = async () => {
    await clearCartMutation.mutateAsync();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isLoading,
        addToCart,
        removeFromCart,
        clearCart,
        refetch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
