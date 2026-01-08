import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "T-Shirt",
    price: 100,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "clothes",
  },
  {
    id: "2",
    name: "Jacket",
    price: 200,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "clothes",
  },
  {
    id: "3",
    name: "Running Shoes",
    price: 8000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "shoes",
  },
  {
    id: "4",
    name: "Wallet",
    price: 500,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "accessories",
  },
  {
    id: "5",
    name: "Headphones",
    price: 3000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "electronics",
  },
  {
    id: "6",
    name: "Sunglasses",
    price: 20,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "accessories",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}