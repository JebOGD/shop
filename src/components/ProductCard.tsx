import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white dark:bg-zinc-800 border-2 border-zinc-900 dark:border-zinc-300">
        <div className="relative aspect-square border-b-2 border-zinc-900 dark:border-zinc-300">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-3">
          <p className="text-xs text-zinc-600 dark:text-zinc-400 uppercase mb-1">
            {product.category}
          </p>
          <h3 className="font-bold text-zinc-900 dark:text-white mb-1">
            {product.name}
          </h3>
          <p className="text-lg font-mono text-zinc-900 dark:text-white">
            {product.price.toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
  );
}
