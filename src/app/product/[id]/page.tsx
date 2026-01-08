import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById, products } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | MyShop`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative aspect-square border-2 border-zinc-900 dark:border-zinc-300 bg-zinc-100 dark:bg-zinc-800">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-mono text-zinc-600 dark:text-zinc-400 uppercase mb-2">
              {product.category}
            </p>
            <h1 className="text-3xl font-mono font-bold text-zinc-900 dark:text-white mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-mono font-bold text-zinc-900 dark:text-white mb-6">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 mb-8 leading-relaxed">
              {product.description}
            </p>
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}