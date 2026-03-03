import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Nat32 "mo:core/Nat32";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";



actor {
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    priceCents : Nat;
    description : Text;
    features : [Text];
    imageUrl : Text;
    stock : Nat;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Cart = [CartItem];

  type ShippingInfo = {
    name : Text;
    address : Text;
    email : Text;
  };

  type Order = {
    id : Nat;
    items : [CartItem];
    shipping : ShippingInfo;
    totalCents : Nat;
    timestamp : Time.Time;
    caller : Principal;
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let products = Map.empty<Nat, Product>();
  var nextProductId = 8;

  let carts = Map.empty<Principal, Cart>();
  let orders = Map.empty<Nat, Order>();
  var nextOrderId = 1;
  let contactMessages = List.empty<ContactMessage>();

  func seedProducts() {
    let sampleProducts : [Product] = [
      {
        id = 1;
        name = "Baggy Vintage Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Relaxed vintage-inspired baggy pants in a rich brown plaid. A statement piece built for effortless style.";
        features = ["Relaxed baggy fit", "Vintage plaid pattern", "High-quality fabric", "Unisex design"];
        imageUrl = "/assets/uploads/728ed3a7056f6d549e4713cb5a9fdc99-3.jpg";
        stock = 20;
      },
      {
        id = 2;
        name = "Baggy Vintage Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Relaxed vintage-inspired baggy pants in a bold black plaid. A versatile wardrobe essential.";
        features = ["Relaxed baggy fit", "Black plaid pattern", "High-quality fabric", "Unisex design"];
        imageUrl = "/assets/uploads/c06bd491e629cc58123c67f059c56864-5.jpg";
        stock = 20;
      },
      {
        id = 3;
        name = "Olive Baggy Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Easy-wearing olive baggy pants with a clean, relaxed silhouette. A modern wardrobe staple.";
        features = ["Wide-leg fit", "Olive colourway", "Soft comfortable fabric", "Everyday wear"];
        imageUrl = "/assets/uploads/952129590a0cb934971fb405b1ce688d-7.jpg";
        stock = 20;
      },
      {
        id = 4;
        name = "Burgundy Ribbed Shirt";
        category = "Shirts";
        priceCents = 199900;
        description = "A refined burgundy ribbed shirt with a clean cut and premium texture. Understated luxury for every occasion.";
        features = ["Ribbed texture", "Deep burgundy colour", "Regular fit", "Premium fabric"];
        imageUrl = "/assets/uploads/77e7db1cfaa122f30cdd3542264cd8af-1.jpg";
        stock = 30;
      },
      {
        id = 5;
        name = "Cat Embroidery Shirt";
        category = "Shirts";
        priceCents = 199900;
        description = "A playful yet sophisticated shirt featuring a delicate cat embroidery detail. Unique and wearable art.";
        features = ["Cat embroidery detail", "Soft fabric", "Relaxed fit", "Conversation piece"];
        imageUrl = "/assets/uploads/e69659b53c59b7ce39b555473713f573-4.jpg";
        stock = 30;
      },
      {
        id = 6;
        name = "Cat Denim Skirt";
        category = "Skirts";
        priceCents = 199900;
        description = "A charming denim skirt with a subtle cat embroidery accent. Effortlessly cool and feminine.";
        features = ["Denim fabric", "Cat embroidery detail", "A-line silhouette", "Versatile styling"];
        imageUrl = "/assets/uploads/17c0fa49f6b4bb9827425433e5b4caf0-6.jpg";
        stock = 25;
      },
      {
        id = 7;
        name = "Jacket & Skirt Set";
        category = "Sets";
        priceCents = 399900;
        description = "A polished co-ord set pairing a structured jacket with a matching skirt. Elevated dressing, effortlessly done.";
        features = ["Co-ordinated set", "Structured jacket", "Matching skirt", "Premium finish"];
        imageUrl = "/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-2.jpg";
        stock = 15;
      },
    ];

    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };
  };

  // Product APIs
  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductById(productId : Nat) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(p) { p.category == category }
    );
  };

  public query ({ caller }) func getCategories() : async [Text] {
    products.values().toArray().map(func(p) { p.category });
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    products.add(nextProductId, { product with id = nextProductId });
    nextProductId += 1;
  };

  // Cart APIs
  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    let updatedCart = List.fromArray<CartItem>(currentCart);
    updatedCart.add({ productId; quantity });

    carts.add(caller, updatedCart.toArray());
  };

  public shared ({ caller }) func updateCartQuantity(productId : Nat, quantity : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    let filteredCart = List.fromArray<CartItem>(currentCart);
    let updatedCartArray = filteredCart.filter(
      func(item) { item.productId != productId }
    ).toArray();

    let updatedCart = List.fromArray<CartItem>(updatedCartArray);
    updatedCart.add({ productId; quantity });

    carts.add(caller, updatedCart.toArray());
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    let updatedCart = List.fromArray<CartItem>(
      currentCart.filter(
        func(item) { item.productId != productId }
      )
    );
    carts.add(caller, updatedCart.toArray());
  };

  public shared ({ caller }) func clearCart() : async () {
    carts.remove(caller);
  };

  public query ({ caller }) func getCart() : async Cart {
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };
  };

  // Order APIs
  public shared ({ caller }) func placeOrder(shipping : ShippingInfo) : async () {
    let cart = switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) { cart };
    };

    if (cart.size() == 0) {
      Runtime.trap("Cart is empty");
    };

    let totalCents = cart.foldLeft(
      0,
      func(acc, item) {
        switch (products.get(item.productId)) {
          case (null) { acc };
          case (?product) { acc + (product.priceCents * item.quantity) };
        };
      },
    );

    let orderId = nextOrderId;
    nextOrderId += 1;

    let order : Order = {
      id = orderId;
      items = cart;
      shipping;
      totalCents;
      timestamp = Time.now();
      caller;
    };

    orders.add(orderId, order);
    carts.remove(caller);
  };

  public query ({ caller }) func getOrders() : async [Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func getMyOrders() : async [Order] {
    let filteredOrders = orders.values().toArray().filter(
      func(order) { order.caller == caller }
    );
    filteredOrders;
  };

  // Contact APIs
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let contact : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };

    contactMessages.add(contact);
  };

  public query ({ caller }) func getContactMessages() : async [ContactMessage] {
    contactMessages.toArray();
  };
};
