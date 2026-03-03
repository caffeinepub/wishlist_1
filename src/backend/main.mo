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

  // Products
  let products = Map.empty<Nat, Product>();
  var nextProductId = 1;

  // Carts
  let carts = Map.empty<Principal, Cart>();

  // Orders
  let orders = Map.empty<Nat, Order>();
  var nextOrderId = 1;

  // Contact Messages
  let contactMessages = List.empty<ContactMessage>();

  func seedProducts() {
    let sampleProducts : [Product] = [
      {
        id = 1;
        name = "Luxury T-Shirt";
        category = "Essentials";
        priceCents = 2999;
        description = "Premium cotton t-shirt with a tailored fit.";
        features = ["100% cotton", "S-XL sizes", "Multiple colors"];
        imageUrl = "https://example.com/tshirt.jpg";
        stock = 50;
      },
      {
        id = 2;
        name = "Leather Wallet";
        category = "Essentials";
        priceCents = 4999;
        description = "Handcrafted genuine leather wallet.";
        features = ["Multiple card slots", "RFID protection"];
        imageUrl = "https://example.com/wallet.jpg";
        stock = 30;
      },
      {
        id = 3;
        name = "Designer Sneakers";
        category = "Essentials";
        priceCents = 12999;
        description = "Stylish sneakers with premium materials.";
        features = ["Leather & suede", "Comfort fit"];
        imageUrl = "https://example.com/sneakers.jpg";
        stock = 20;
      },
      {
        id = 4;
        name = "Smartwatch";
        category = "Lifestyle";
        priceCents = 19999;
        description = "Feature-rich smartwatch with fitness tracking.";
        features = ["Heart rate monitor", "Water resistant"];
        imageUrl = "https://example.com/smartwatch.jpg";
        stock = 15;
      },
      {
        id = 5;
        name = "Bluetooth Earbuds";
        category = "Lifestyle";
        priceCents = 8999;
        description = "Wireless earbuds with noise cancellation.";
        features = ["Long battery life", "Charging case included"];
        imageUrl = "https://example.com/earbuds.jpg";
        stock = 25;
      },
      {
        id = 6;
        name = "Espresso Machine";
        category = "Lifestyle";
        priceCents = 24999;
        description = "Premium espresso machine for coffee lovers.";
        features = ["Built-in grinder", "Programmable settings"];
        imageUrl = "https://example.com/espresso.jpg";
        stock = 10;
      },
      {
        id = 7;
        name = "Limited Edition Watch";
        category = "Limited";
        priceCents = 49999;
        description = "Exclusive watch with unique design.";
        features = ["Numbered edition", "Luxury materials"];
        imageUrl = "https://example.com/watch.jpg";
        stock = 5;
      },
      {
        id = 8;
        name = "Artisan Handbag";
        category = "Limited";
        priceCents = 29999;
        description = "Handcrafted handbag from premium leather.";
        features = ["Unique design", "Limited stock"];
        imageUrl = "https://example.com/handbag.jpg";
        stock = 8;
      },
      {
        id = 9;
        name = "Signature Fragrance";
        category = "Limited";
        priceCents = 14999;
        description = "Exclusive fragrance with unique scent profile.";
        features = ["Long-lasting", "Elegant packaging"];
        imageUrl = "https://example.com/fragrance.jpg";
        stock = 12;
      },
      {
        id = 10;
        name = "Gift Card $50";
        category = "Essentials";
        priceCents = 5000;
        description = "Wishlist brand gift card.";
        features = ["Digital delivery", "No expiration"];
        imageUrl = "https://example.com/giftcard50.jpg";
        stock = 100;
      },
      {
        id = 11;
        name = "Gift Card $100";
        category = "Essentials";
        priceCents = 10000;
        description = "Wishlist brand gift card.";
        features = ["Digital delivery", "No expiration"];
        imageUrl = "https://example.com/giftcard100.jpg";
        stock = 100;
      },
      {
        id = 12;
        name = "Lifestyle Bundle";
        category = "Lifestyle";
        priceCents = 39999;
        description = "Special bundle of lifestyle products.";
        features = ["Includes 3 products", "Exclusive savings"];
        imageUrl = "https://example.com/bundle.jpg";
        stock = 10;
      },
    ];

    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };
    nextProductId := 13;
  };

  // Seed on first installation
  seedProducts();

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
    let filtered = products.values().toArray().filter(
      func(p) { p.category == category }
    );
    filtered;
  };

  public query ({ caller }) func getCategories() : async [Text] {
    products.values().toArray().map(
      func(p) { p.category }
    );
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
