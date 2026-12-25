
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <article className="product-card min-w-0">
      <Link
        to={`/product/${product.id}`}
        className="block overflow-hidden rounded-[18px] bg-[#f0eeed]"
      >
        <div className="flex aspect-[4/4.4] items-center justify-center p-3 sm:p-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-image h-full w-full object-contain mix-blend-multiply"
            loading="lazy"
          />
        </div>
      </Link>

      <Link to={`/product/${product.id}`} className="mt-3 block">
        <h3 className="line-clamp-1 text-sm font-bold sm:text-base">
          {product.title}
        </h3>
      </Link>

      <div className="mt-1 flex items-center gap-1 text-amber-500">
        <Star size={14} fill="currentColor" />
        <span className="text-xs text-gray-700">
          {product.rating?.toFixed(1) ?? '4.5'}/5
        </span>
      </div>

      <div className="mt-2">
        <span className="text-lg font-bold">
          ${product.price.toFixed(2)}
        </span>
      </div>
    </article>
  )
}
