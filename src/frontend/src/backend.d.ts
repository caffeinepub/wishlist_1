import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ShippingInfo {
    name: string;
    email: string;
    address: string;
}
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export type Cart = Array<CartItem>;
export interface CartItem {
    size: string;
    productId: bigint;
    quantity: bigint;
}
export interface Order {
    id: bigint;
    status: string;
    totalCents: bigint;
    shipping: ShippingInfo;
    timestamp: Time;
    caller: Principal;
    items: Array<CartItem>;
}
export interface Product {
    id: bigint;
    features: Array<string>;
    name: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    category: string;
    priceCents: bigint;
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    addToCart(productId: bigint, quantity: bigint, size: string): Promise<void>;
    clearCart(): Promise<void>;
    getCart(): Promise<Cart>;
    getCategories(): Promise<Array<string>>;
    getContactMessages(): Promise<Array<ContactMessage>>;
    getMyOrders(): Promise<Array<Order>>;
    getOrders(): Promise<Array<Order>>;
    getProductById(productId: bigint): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    placeOrder(shipping: ShippingInfo): Promise<void>;
    removeFromCart(productId: bigint, size: string): Promise<void>;
    submitContactMessage(name: string, email: string, message: string): Promise<void>;
    updateCartQuantity(productId: bigint, quantity: bigint, size: string): Promise<void>;
    updateOrderStatus(orderId: bigint, status: string): Promise<void>;
}
