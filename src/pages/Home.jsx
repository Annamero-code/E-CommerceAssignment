
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useGetProductsQuery } from '../services/productApi'
import ProductGrid from '../components/ProductGrid'
import Loading from '../components/Loading'

const brands = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein']

const clothingCategories = [
  'mens-shirts',
  'womens-dresses',
  'tops',
  'mens-shoes',
  'womens-shoes',
]

const customers = [
  {
    name: 'Sarah M.',
    review:
      'I love the quality of the clothes. Everything fits perfectly and looks amazing!',
  },
  {
    name: 'Alex K.',
    review:
      'Great shopping experience! The designs are stylish and the delivery was smooth.',
  },
  {
    name: 'James L.',
    review:
      'Excellent quality and beautiful styles. I will definitely shop here again!',
  },
]

export default function Home() {
  const { data, isLoading, isError } = useGetProductsQuery()

  const products = (data?.products ?? []).filter((product) =>
    clothingCategories.includes(product.category)
  )

  return (
    <>
      <section className="overflow-hidden bg-[#f2f0ef]">
        <div className="container-page grid min-h-[510px] items-center gap-6 py-12 md:grid-cols-2 md:py-0">
          <div className="relative z-10">
            <h1 className="max-w-[620px] text-[42px] font-black leading-[.98] tracking-[-2px] sm:text-6xl lg:text-[68px]">
              FIND CLOTHES THAT MATCH YOUR STYLE
            </h1>

            <p className="mt-6 max-w-[520px] text-sm leading-6 text-gray-600 sm:text-base">
              Browse through our diverse range of carefully crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>

            <Link
              to="/category"
              className="mt-7 inline-flex min-w-40 items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Shop Now
            </Link>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {[
                ['200+', 'International Brands'],
                ['2,000+', 'High-Quality Products'],
                ['30,000+', 'Happy Customers'],
              ].map(([number, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold">{number}</p>
                  <p className="mt-1 text-xs text-gray-600">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex h-[340px] items-center justify-center md:h-[510px]">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85"
              alt="Fashion models wearing modern outfits"
              className="h-full w-full rounded-[4px] object-cover object-top"
            />
            <span className="absolute right-2 top-8 text-5xl">✦</span>
            <span className="absolute left-2 top-1/2 text-3xl">✦</span>
          </div>
        </div>
      </section>

      <section className="bg-black py-7 text-white">
        <div className="container-page flex flex-wrap items-center justify-around gap-5">
          {brands.map((brand) => (
            <span key={brand} className="text-xl font-bold tracking-wide sm:text-2xl">
              {brand}
            </span>
          ))}
        </div>
      </section>

      <section id="new-arrivals" className="container-page py-16">
        <div className="relative mb-9 flex items-center justify-center">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            NEW ARRIVALS
          </h2>

          <Link
            to="/category"
            className="absolute right-0 flex items-center gap-2 text-sm font-semibold"
          >
            View all <ArrowRight size={17} />
          </Link>
        </div>

        {isLoading ? (
          <Loading />
        ) : isError ? (
          <p>Unable to load products. Please try again.</p>
        ) : (
          <ProductGrid products={products.slice(0, 4)} />
        )}
      </section>

      <section id="top-selling" className="container-page border-t border-gray-200 py-16">
        <div className="relative mb-9 flex items-center justify-center">
          <h2 className="text-center text-3xl font-black sm:text-4xl">
            TOP SELLING
          </h2>

          <Link
            to="/category"
            className="absolute right-0 flex items-center gap-2 text-sm font-semibold"
          >
            View all <ArrowRight size={17} />
          </Link>
        </div>

        {isLoading ? (
          <Loading />
        ) : isError ? (
          <p>Unable to load products. Please try again.</p>
        ) : (
          <ProductGrid products={products.slice(4, 8)} />
        )}
      </section>

      <section className="container-page py-8">
        <div className="rounded-[28px] bg-[#f0f0f0] px-5 py-12 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-black sm:text-4xl">
            BROWSE BY DRESS STYLE
          </h2>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <Link
              to="/category?category=mens-shirts"
              className="flex min-h-36 items-center justify-between overflow-hidden rounded-2xl bg-white p-7 text-left text-2xl font-bold"
            >
              Casual <span className="text-5xl">👕</span>
            </Link>

            <Link
              to="/category?category=womens-dresses"
              className="flex min-h-36 items-center justify-between overflow-hidden rounded-2xl bg-white p-7 text-left text-2xl font-bold"
            >
              Formal <span className="text-5xl">👗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Happy Customers */}
      <section className="container-page py-16">
        <h2 className="mb-9 text-center text-3xl font-black sm:text-4xl">
          OUR HAPPY CUSTOMERS
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {customers.map((customer) => (
            <div
              key={customer.name}
              className="rounded-2xl border border-gray-200 p-6"
            >
              <div className="mb-3 flex gap-1 text-yellow-400">
                {'★★★★★'.split('').map((star, index) => (
                  <span key={index}>{star}</span>
                ))}
              </div>

              <h3 className="mb-2 font-bold">{customer.name}</h3>

              <p className="text-sm leading-6 text-gray-600">
                {customer.review}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-page py-16">
        <div className="rounded-2xl bg-black px-6 py-10 text-white sm:flex sm:items-center sm:justify-between sm:px-12">
          <h2 className="max-w-xl text-3xl font-black sm:text-4xl">
            STAY UP TO DATE ABOUT OUR LATEST OFFERS
          </h2>

          <div className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:mt-0">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full bg-white px-5 py-3 text-sm text-black outline-none"
            />

            <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
