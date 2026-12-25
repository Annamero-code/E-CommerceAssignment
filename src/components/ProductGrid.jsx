import ProductCard from './ProductCard'

export default function ProductGrid({ products = [] }) {
  if (!products.length) {
    return (
      <p className="py-12 text-center text-gray-500">
        No products found.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}