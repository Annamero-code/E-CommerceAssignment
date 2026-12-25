
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Minus, Plus, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { useGetProductQuery } from "../services/productApi";
import { addToCart } from "../features/cart/cartSlice";
import Loading from "../components/Loading";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductQuery(id);

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (isLoading) return <Loading />;

  if (isError || !product) {
    return (
      <div className="container-page py-20 text-center">
        <p className="mb-4">Product not found.</p>
        <Link to="/category" className="underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [product.thumbnail];

  const outOfStock = product.stock <= 0;

  return (
    <main className="container-page py-10">
      <p className="mb-8 text-sm text-gray-500">
        <Link to="/">Home</Link> /{" "}
        <Link to="/category">Shop</Link> / {product.title}
      </p>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-[100px_1fr]">
          <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col">
            {images.slice(0, 4).map((image, index) => (
              <button
                key={image}
                onClick={() => setSelectedImage(index)}
                className={`h-20 w-20 shrink-0 rounded-xl bg-[#f0f0f0] p-2 ${
                  selectedImage === index
                    ? "ring-2 ring-black"
                    : ""
                }`}
              >
                <img
                  src={image}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>

          <div className="order-1 flex min-h-[350px] items-center justify-center rounded-2xl bg-[#f0f0f0] p-6 sm:order-2">
            <img
              src={images[selectedImage]}
              alt={product.title}
              className="max-h-[480px] w-full object-contain"
            />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex text-amber-500">
              <Star size={18} fill="currentColor" />
            </div>
            <span className="text-sm">
              {product.rating?.toFixed(1) ?? "No rating"} / 5
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold">
            ${product.price}
          </p>

          <p className="mt-5 text-sm leading-7 text-gray-600">
            {product.description}
          </p>

          <div className="my-6 space-y-3 border-y border-gray-200 py-5">
            <p className="text-sm">
              Category:{" "}
              <span className="font-semibold">
                {product.category}
              </span>
            </p>

            <p className="text-sm">
              Availability:{" "}
              <span className="font-semibold">
                {outOfStock ? "Out of stock" : "In stock"}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-5 rounded-full bg-[#f0f0f0] px-5 py-3">
              <button
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity((value) => Math.max(1, value - 1))
                }
                className="disabled:opacity-30"
              >
                <Minus size={16} />
              </button>

              <span className="font-semibold">{quantity}</span>

              <button
                disabled={quantity >= product.stock}
                onClick={() =>
                  setQuantity((value) =>
                    Math.min(product.stock, value + 1)
                  )
                }
                className="disabled:opacity-30"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              disabled={outOfStock}
              onClick={() => {
                for (let index = 0; index < quantity; index++) {
                  dispatch(addToCart(product));
                }
              }}
              className="min-w-[180px] flex-1 rounded-full bg-black px-8 py-3 font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {outOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
