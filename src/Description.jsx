import product from "./product";

export default function Description() {
  return (
    <p className="text-sm text-gray-600 mt-2">
      {product.description}
    </p>
  );
}
