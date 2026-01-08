"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-mono font-bold text-zinc-900 dark:text-white mb-8">
            Cart
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8">
            Your cart is empty
          </p>
          <Link 
            href="/"
            className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-mono font-bold py-3 px-6 border-2 border-zinc-900 dark:border-white uppercase"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return(
    <div>
      <h1>Cart</h1>
    </div>
  )
}
