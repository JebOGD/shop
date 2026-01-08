"use client";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  return (
    <button
      onClick={() => addToCart(product)}
      className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-mono font-bold py-3 px-6 border-2 border-zinc-900 dark:border-white uppercase">
      Add to Cart
    </button>
  );
}