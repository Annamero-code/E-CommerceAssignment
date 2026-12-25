
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '../features/cart/cartSlice'

export default function Cart() {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const discount = subtotal * 0.2
  const delivery = items.length ? 15 : 0
  const total = subtotal - discount + delivery

  return (
    <main className="container-page min-h-[55vh] py-10">
      <h1 className="mb-8 text-3xl font-black sm:text-4xl">
        YOUR CART
      </h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 px-6 py-16 text-center">
          <p className="text-lg font-semibold">Your cart is empty.</p>

          <p className="mt-2 text-sm text-gray-500">
            Looks like you haven't added anything yet.
          </p>

          <Link
            to="/category"
            className="mt-6 inline-block rounded-full bg-black px-8 py-3 text-sm font-semibold text-white"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl border border-gray-200 p-4 sm:p-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 border-b border-gray-200 py-5 first:pt-0 last:border-0 last:pb-0"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="flex h-28 w-24 shrink-0 items-center justify-center rounded-xl bg-[#f0f0f0] p-2 sm:h-32 sm:w-28"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${item.id}`}
                        className="line-clamp-2 text-sm font-bold sm:text-base"
                      >
                        {item.title}
                      </Link>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.category}
                      </p>

                      <p className="mt-2 text-lg font-bold">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label={`Remove ${item.title}`}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>

                  <div className="mt-auto flex justify-end">
                    <div className="flex items-center gap-4 rounded-full bg-[#f0f0f0] px-4 py-2">
                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="min-w-3 text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                        disabled={item.quantity >= item.stock}
                        aria-label="Increase quantity"
                        className="disabled:opacity-30"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-bold">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Discount (20%)</span>
                <strong className="text-red-500">
                  -${discount.toFixed(2)}
                </strong>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Delivery Fee</span>
                <strong>${delivery.toFixed(2)}</strong>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-base">
                  <span>Total</span>
                  <strong>${total.toFixed(2)}</strong>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <input
                placeholder="Add promo code"
                className="min-w-0 flex-1 rounded-full bg-[#f0f0f0] px-4 py-3 text-sm outline-none"
              />

              <button className="rounded-full bg-black px-5 text-sm font-semibold text-white">
                Apply
              </button>
            </div>

            <button
              onClick={() =>
                window.alert(
                  'Checkout is a demo feature for this school assignment.'
                )
              }
              className="mt-5 flex w-full items-center justify-center rounded-full bg-black px-6 py-4 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Go to Checkout →
            </button>

            <button
              onClick={() => dispatch(clearCart())}
              className="mt-3 w-full text-xs text-gray-500 underline"
            >
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}
