import type { Product } from "../backend.d.ts";

export const STATIC_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "Draped Wide-Leg Pants",
    category: "Pants",
    priceCents: 399900n,
    description:
      "Dramatic draped wide-leg pants in a dark charcoal tone. High-waisted with an elegant twist detail.",
    features: [
      "Dramatic wide-leg silhouette",
      "Draped twist waist detail",
      "Dark charcoal fabric",
      "Elevated everyday wear",
    ],
    imageUrl: "/assets/uploads/0b4a647c5c0d72c3c555e4c453eaecf1-4.jpg",
    stock: 20n,
  },
  {
    id: 2n,
    name: "Baggy Vintage Pants",
    category: "Pants",
    priceCents: 399900n,
    description:
      "Relaxed vintage-inspired baggy pants in a bold black plaid with deconstructed layered detailing.",
    features: [
      "Relaxed baggy fit",
      "Black plaid pattern",
      "Layered deconstructed design",
      "Statement silhouette",
    ],
    imageUrl: "/assets/uploads/c06bd491e629cc58123c67f059c56864-2-11.jpg",
    stock: 20n,
  },
  {
    id: 3n,
    name: "Burgundy Ribbed Shirt",
    category: "Shirts",
    priceCents: 199900n,
    description:
      "A refined burgundy ribbed shirt with a clean cut and premium texture.",
    features: [
      "Ribbed texture",
      "Deep burgundy colour",
      "Fitted silhouette",
      "Premium fabric",
    ],
    imageUrl: "/assets/uploads/77e7db1cfaa122f30cdd3542264cd8af-2-2.jpg",
    stock: 30n,
  },
  {
    id: 4n,
    name: "Striped Cropped Shirt",
    category: "Shirts",
    priceCents: 199900n,
    description:
      "A vintage-inspired cropped striped shirt with a mini tie accessory for a styled editorial look.",
    features: [
      "Cropped length",
      "Striped pattern",
      "Mini tie detail included",
      "Boxy relaxed fit",
    ],
    imageUrl: "/assets/uploads/59f779995100f451c1ea69b3f22f6f30-6.jpg",
    stock: 30n,
  },
  {
    id: 5n,
    name: "Jacket & Skirt Set",
    category: "Sets",
    priceCents: 399900n,
    description:
      "A polished co-ord set pairing a structured toggle jacket with a pleated mini skirt.",
    features: [
      "Co-ordinated set",
      "Toggle closure jacket",
      "Pleated mini skirt",
      "Premium finish",
    ],
    imageUrl: "/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-2-3.jpg",
    stock: 15n,
  },
  {
    id: 6n,
    name: "Ribbon Top & Pants Set",
    category: "Sets",
    priceCents: 399900n,
    description:
      "An editorial outfit pairing a grey ribbon-tie cropped top with wide black trousers.",
    features: [
      "Ribbon tie cropped top",
      "Wide-leg black trousers",
      "Full outfit look",
      "Minimal editorial style",
    ],
    imageUrl: "/assets/uploads/614272201580c368fb691a03009a64d9-1.jpg",
    stock: 15n,
  },
  {
    id: 7n,
    name: "Cat Denim Skirt",
    category: "Skirts",
    priceCents: 199900n,
    description:
      "A bold asymmetric denim wrap skirt featuring large cat print graphics. A statement piece.",
    features: [
      "Asymmetric wrap design",
      "Cat graphic print",
      "Dark denim fabric",
      "Belted waist",
    ],
    imageUrl: "/assets/uploads/17c0fa49f6b4bb9827425433e5b4caf0-2-9.jpg",
    stock: 25n,
  },
];
