import { useQueryClient } from "@tanstack/react-query";
import { type ReactNode, createContext, useCallback, useContext } from "react";
import { toast } from "sonner";
import type { CartItem } from "../backend.d.ts";
import {
  useAddToCart,
  useClearCart,
  useGetCart,
  useRemoveFromCart,
  useUpdateCartQuantity,
} from "../hooks/useQueries";

interface CartContextValue {
  cartItems: CartItem[];
  cartCount: number;
  isLoading: boolean;
  addItem: (
    productId: bigint,
    quantity?: bigint,
    size?: string,
  ) => Promise<void>;
  updateQuantity: (
    productId: bigint,
    quantity: bigint,
    size: string,
  ) => Promise<void>;
  removeItem: (productId: bigint, size: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { data: cartItems = [], isLoading } = useGetCart();
  const addToCartMutation = useAddToCart();
  const updateQuantityMutation = useUpdateCartQuantity();
  const removeFromCartMutation = useRemoveFromCart();
  const clearCartMutation = useClearCart();

  const cartCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0,
  );

  const addItem = useCallback(
    async (productId: bigint, quantity = 1n, size = "M") => {
      await addToCartMutation.mutateAsync({ productId, quantity, size });
      await queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Added to cart");
    },
    [addToCartMutation, queryClient],
  );

  const updateQuantity = useCallback(
    async (productId: bigint, quantity: bigint, size: string) => {
      await updateQuantityMutation.mutateAsync({ productId, quantity, size });
    },
    [updateQuantityMutation],
  );

  const removeItem = useCallback(
    async (productId: bigint, size: string) => {
      await removeFromCartMutation.mutateAsync({ productId, size });
      toast.success("Removed from cart");
    },
    [removeFromCartMutation],
  );

  const clearCartFn = useCallback(async () => {
    await clearCartMutation.mutateAsync();
  }, [clearCartMutation]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        isLoading,
        addItem,
        updateQuantity,
        removeItem,
        clearCart: clearCartFn,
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
