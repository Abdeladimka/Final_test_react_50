import product from "./product";

export default function Price() {
  return (
    <p className="text-lg font-bold text-green-600">
      {product.price}
    </p>
  );
}
