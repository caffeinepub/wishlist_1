import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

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
    size : Text;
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
    status : Text;
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  // Persistent variables stored in stable memory (no explicit 'stable' keyword)
  var productsEntries : [(Nat, Product)] = [];
  var cartsEntries : [(Principal, Cart)] = [];
  var ordersEntries : [(Nat, Order)] = [];
  var contactMessagesArr : [ContactMessage] = [];
  var nextProductId : Nat = 11;
  var nextOrderId : Nat = 1;

  // In-memory runtime maps for fast access
  let products = Map.empty<Nat, Product>();
  let carts = Map.empty<Principal, Cart>();
  let orders = Map.empty<Nat, Order>();
  let contactMessages = List.empty<ContactMessage>();

  system func preupgrade() {
    productsEntries := products.entries().toArray();
    cartsEntries := carts.entries().toArray();
    ordersEntries := orders.entries().toArray();
    contactMessagesArr := contactMessages.toArray();
  };

  system func postupgrade() {
    // Restore products from stable array
    for ((productId, product) in productsEntries.vals()) {
      products.add(productId, product);
    };

    // Restore carts from stable array
    for ((principal, cart) in cartsEntries.vals()) {
      carts.add(principal, cart);
    };

    // Restore orders from stable array
    for ((orderId, order) in ordersEntries.vals()) {
      orders.add(orderId, order);
    };

    // Restore contactMessages from stable array
    contactMessages.addAll(contactMessagesArr.values().reverse());

    // Always refresh product catalog with latest images and prices
    products.clear();
    seedProducts();
  };

  func seedProducts() {
    let sampleProducts : [Product] = [
      {
        id = 1;
        name = "Draped Wide-Leg Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Dramatic draped wide-leg pants in a dark charcoal tone. High-waisted with an elegant twist detail.";
        features = [
          "Dramatic wide-leg silhouette",
          "Draped twist waist detail",
          "Dark charcoal fabric",
          "Elevated everyday wear",
        ];
        imageUrl = "/assets/uploads/0b4a647c5c0d72c3c555e4c453eaecf1-4.jpg";
        stock = 20;
      },
      {
        id = 2;
        name = "Draped Wide-Leg Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Dramatic draped wide-leg pants — alternate view.";
        features = [
          "Dramatic wide-leg silhouette",
          "Draped twist waist detail",
          "Dark charcoal fabric",
          "Elevated everyday wear",
        ];
        imageUrl = "/assets/uploads/0b4a647c5c0d72c3c555e4c453eaecf1-1-8.jpg";
        stock = 20;
      },
      {
        id = 3;
        name = "Baggy Vintage Pants";
        category = "Pants";
        priceCents = 399900;
        description = "Relaxed vintage-inspired baggy pants in a bold black plaid with deconstructed layered detailing.";
        features = [
          "Relaxed baggy fit",
          "Black plaid pattern",
          "Layered deconstructed design",
          "Statement silhouette",
        ];
        imageUrl = "/assets/uploads/c06bd491e629cc58123c67f059c56864-2-11.jpg";
        stock = 20;
      },
      {
        id = 4;
        name = "Burgundy Ribbed Shirt";
        category = "Shirts";
        priceCents = 199900;
        description = "A refined burgundy ribbed shirt with a clean cut and premium texture.";
        features = [
          "Ribbed texture",
          "Deep burgundy colour",
          "Fitted silhouette",
          "Premium fabric",
        ];
        imageUrl = "/assets/uploads/77e7db1cfaa122f30cdd3542264cd8af-2-2.jpg";
        stock = 30;
      },
      {
        id = 5;
        name = "Burgundy Ribbed Shirt";
        category = "Shirts";
        priceCents = 199900;
        description = "A refined burgundy ribbed shirt — alternate view showing full fit.";
        features = [
          "Ribbed texture",
          "Deep burgundy colour",
          "Short sleeve",
          "Flattering fit",
        ];
        imageUrl = "/assets/uploads/77e7db1cfaa122f30cdd3542264cd8af-3-10.jpg";
        stock = 30;
      },
      {
        id = 6;
        name = "Striped Cropped Shirt";
        category = "Shirts";
        priceCents = 199900;
        description = "A vintage-inspired cropped striped shirt with a mini tie accessory for a styled editorial look.";
        features = [
          "Cropped length",
          "Striped pattern",
          "Mini tie detail included",
          "Boxy relaxed fit",
        ];
        imageUrl = "/assets/uploads/59f779995100f451c1ea69b3f22f6f30-6.jpg";
        stock = 30;
      },
      {
        id = 7;
        name = "Jacket & Skirt Set";
        category = "Sets";
        priceCents = 399900;
        description = "A polished co-ord set pairing a structured toggle jacket with a pleated mini skirt.";
        features = [
          "Co-ordinated set",
          "Toggle closure jacket",
          "Pleated mini skirt",
          "Premium finish",
        ];
        imageUrl = "/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-2-3.jpg";
        stock = 15;
      },
      {
        id = 8;
        name = "Jacket & Skirt Set";
        category = "Sets";
        priceCents = 399900;
        description = "The Jacket & Skirt Set styled together — structured toggle jacket over pleated mini skirt.";
        features = [
          "Co-ordinated set",
          "Toggle closure jacket",
          "Pleated mini skirt",
          "Editorial styling",
        ];
        imageUrl = "/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-3-5.jpg";
        stock = 15;
      },
      {
        id = 9;
        name = "Ribbon Top & Pants Set";
        category = "Sets";
        priceCents = 399900;
        description = "An editorial outfit pairing a grey ribbon-tie cropped top with wide black trousers.";
        features = [
          "Ribbon tie cropped top",
          "Wide-leg black trousers",
          "Full outfit look",
          "Minimal editorial style",
        ];
        imageUrl = "/assets/uploads/614272201580c368fb691a03009a64d9-1.jpg";
        stock = 15;
      },
      {
        id = 10;
        name = "Cat Denim Skirt";
        category = "Skirts";
        priceCents = 199900;
        description = "A bold asymmetric denim wrap skirt featuring large cat print graphics. A statement piece.";
        features = [
          "Asymmetric wrap design",
          "Cat graphic print",
          "Dark denim fabric",
          "Belted waist",
        ];
        imageUrl = "/assets/uploads/17c0fa49f6b4bb9827425433e5b4caf0-2-9.jpg";
        stock = 25;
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
  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat, size : Text) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    if (quantity <= 0) {
      Runtime.trap("Quantity must be greater than zero");
    };

    let cartItems = List.fromArray<CartItem>(currentCart);
    cartItems.add({ productId; quantity; size });
    let updatedCart = cartItems.toArray();
    carts.add(caller, updatedCart);
  };

  public shared ({ caller }) func updateCartQuantity(productId : Nat, quantity : Nat, size : Text) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    if (quantity <= 0) {
      Runtime.trap("Quantity must be greater than zero");
    };

    let updatedCart = currentCart.filter(
      func(item) { item.productId != productId or item.size != size }
    );

    let newItem : CartItem = {
      productId;
      quantity;
      size;
    };

    let newCart = updatedCart.concat([newItem]);
    carts.add(caller, newCart);
  };

  public shared ({ caller }) func removeFromCart(productId : Nat, size : Text) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    let updatedCart = currentCart.filter(
      func(item) { not (item.productId == productId and item.size == size) }
    );

    carts.add(caller, updatedCart);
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
      status = "Pending";
    };

    orders.add(orderId, order);
    carts.remove(caller);
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Nat, status : Text) : async () {
    switch (orders.get(orderId)) {
      case (null) {
        Runtime.trap("Order not found");
      };
      case (?order) {
        let updatedOrder = { order with status };
        orders.add(orderId, updatedOrder);
      };
    };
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

