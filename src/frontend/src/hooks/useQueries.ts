import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Order, Product, ShippingInfo } from "../backend.d.ts";
import { STATIC_CATEGORIES } from "../data/categories";
import { STATIC_PRODUCTS } from "../data/products";
import { useActor } from "./useActor";

// ── Products (static — never disappear on redeploy) ───────

export function useGetProducts() {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: () => STATIC_PRODUCTS,
  });
}

export function useGetProductById(productId: bigint | null) {
  return useQuery<Product>({
    queryKey: ["product", productId?.toString()],
    queryFn: () => {
      if (productId === null) throw new Error("No id");
      const product = STATIC_PRODUCTS.find((p) => p.id === productId);
      if (!product) throw new Error("Product not found");
      return product;
    },
    enabled: productId !== null,
  });
}

export function useGetProductsByCategory(category: string | null) {
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: () => {
      if (!category || category === "All") return STATIC_PRODUCTS;
      return STATIC_PRODUCTS.filter((p) => p.category === category);
    },
  });
}

export function useGetCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: () => STATIC_CATEGORIES,
  });
}

// ── Cart ──────────────────────────────────────────────────

export function useAddToCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
      size,
    }: {
      productId: bigint;
      quantity: bigint;
      size: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addToCart(productId, quantity, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useUpdateCartQuantity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
      size,
    }: {
      productId: bigint;
      quantity: bigint;
      size: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateCartQuantity(productId, quantity, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useRemoveFromCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      productId,
      size,
    }: { productId: bigint; size: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.removeFromCart(productId, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useClearCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.clearCart();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useGetCart() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCart();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Orders ────────────────────────────────────────────────

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (shipping: ShippingInfo) => {
      if (!actor) throw new Error("No actor");
      return actor.placeOrder(shipping);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useGetMyOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<Order[]>({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orderId,
      status,
    }: {
      orderId: bigint;
      status: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
    },
  });
}

// ── Contact ───────────────────────────────────────────────

export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitContactMessage(name, email, message);
    },
  });
}
