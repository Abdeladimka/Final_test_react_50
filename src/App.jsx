import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

export default function App() {
  const firstName = "Abdeladim"; // mets "" pour tester "Hello, there!"

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

      {/* Product Card */}
      <div className="bg-white rounded-xl shadow-lg max-w-sm w-full p-5 text-center hover:scale-105 transition-transform">
        <Image />
        <div className="mt-4 space-y-2">
          <Name />
          <Price />
          <Description />
        </div>
      </div>

      {/* Greeting */}
      <div className="mt-6 text-center">
        {firstName ? (
          <>
            <h3 className="text-2xl font-semibold text-gray-800">
              Hello, {firstName}!
            </h3>
            <img
              src="https://via.placeholder.com/120"
              alt="Avatar"
              className="mx-auto mt-3 rounded-full border-4 border-indigo-500"
            />
          </>
        ) : (
          <h3 className="text-2xl font-semibold text-gray-800">
            Hello, there!
          </h3>
        )}
      </div>

    </div>
  );
}
