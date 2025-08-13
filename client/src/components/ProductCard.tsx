import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleBuyNow = () => {
    // Future e-commerce integration placeholder
    console.log("Buy product:", product.id);
  };

  return (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 overflow-hidden"
      data-testid={`product-card-${product.id}`}
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover"
        data-testid={`product-image-${product.id}`}
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid={`product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-gray-600 mb-4" data-testid={`product-description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary" data-testid={`product-price-${product.id}`}>
            {product.price}
          </span>
          <Button
            onClick={handleBuyNow}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-2 font-medium"
            data-testid={`product-buy-${product.id}`}
          >
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}
