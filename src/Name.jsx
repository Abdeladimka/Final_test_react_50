import product from "./product";

export default function Name() {
  return (
    <h2 className="text-xl font-semibold text-gray-800">
      {product.name}
    </h2>
  );
}
