
import { useSearchParams, Link } from 'react-router-dom'
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
  useGetProductsByCategoryQuery,
} from '../services/productApi'
import ProductGrid from '../components/ProductGrid'
import Loading from '../components/Loading'

const clothingCategories = [
  'mens-shirts',
  'womens-dresses',
  'tops',
  'mens-shoes',
  'womens-shoes',
]

export default function Category() {
  const [params, setParams] = useSearchParams()

  const category = params.get('category') || ''
  const search = params.get('search') || ''

  const { data: categories = [] } = useGetCategoriesQuery()

  const allQuery = useGetProductsQuery()
  const categoryQuery = useGetProductsByCategoryQuery(category, {
    skip: !category,
  })

  const loading = category
    ? categoryQuery.isLoading
    : allQuery.isLoading

  const source = category
    ? categoryQuery.data?.products ?? []
    : allQuery.data?.products ?? []

  const products = source.filter(
    (item) =>
      clothingCategories.includes(item.category) &&
      item.title.toLowerCase().includes(search.toLowerCase())
  )

  const format = (value) =>
    value.replaceAll('-', ' ').replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )

  const availableCategories = categories.filter((item) =>
    clothingCategories.includes(
      typeof item === 'string' ? item : item.slug
    )
  )

  return (
    <main className="container-page py-10">
      <div className="mb-8">
        <p className="text-sm text-gray-500">
          <Link to="/">Home</Link> / Shop
        </p>

        <h1 className="mt-3 text-3xl font-black sm:text-4xl">
          {category ? format(category) : 'Shop Clothing'}
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-200 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">Categories</h2>

            <button
              onClick={() => setParams({})}
              className="text-xs text-gray-500 underline"
            >
              Clear
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto md:flex-col">
            <button
              onClick={() => setParams({})}
              className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm ${
                !category ? 'bg-black text-white' : 'bg-gray-100'
              }`}
            >
              All Clothing
            </button>

            {availableCategories.map((item) => {
              const slug = typeof item === 'string' ? item : item.slug

              return (
                <button
                  key={slug}
                  onClick={() => setParams({ category: slug })}
                  className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm ${
                    category === slug
                      ? 'bg-black text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {format(slug)}
                </button>
              )
            })}
          </div>
        </aside>

        <section>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing {products.length} products
            </p>

            <select
              value={category}
              onChange={(event) =>
                setParams(
                  event.target.value
                    ? { category: event.target.value }
                    : {}
                )
              }
              className="max-w-40 rounded-full border border-gray-200 px-3 py-2 text-xs outline-none"
            >
              <option value="">All Clothing</option>

              {availableCategories.map((item) => {
                const slug = typeof item === 'string' ? item : item.slug

                return (
                  <option key={slug} value={slug}>
                    {format(slug)}
                  </option>
                )
              })}
            </select>
          </div>

          {loading ? (
            <Loading />
          ) : (
            <ProductGrid products={products} />
          )}
        </section>
      </div>
    </main>
  )
}
