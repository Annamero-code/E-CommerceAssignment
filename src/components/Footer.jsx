import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#f0f0f0] pt-14">
      <div className="container-page grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">

        <div>
          <Link to="/" className="text-3xl font-black tracking-tight">
            SHOP.CO
          </Link>

          <p className="mt-4 max-w-[280px] text-sm leading-6 text-gray-600">
            Find clothes that match your style and make you feel confident every day.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">COMPANY</h3>
          <p className="mb-3 text-sm text-gray-600">About</p>
          <p className="mb-3 text-sm text-gray-600">Features</p>
          <p className="mb-3 text-sm text-gray-600">Works</p>
          <p className="text-sm text-gray-600">Career</p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">HELP</h3>
          <p className="mb-3 text-sm text-gray-600">Customer Support</p>
          <p className="mb-3 text-sm text-gray-600">Delivery Details</p>
          <p className="mb-3 text-sm text-gray-600">Terms & Conditions</p>
          <p className="text-sm text-gray-600">Privacy Policy</p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">FAQ</h3>
          <p className="mb-3 text-sm text-gray-600">Account</p>
          <p className="mb-3 text-sm text-gray-600">Manage Deliveries</p>
          <p className="mb-3 text-sm text-gray-600">Orders</p>
          <p className="text-sm text-gray-600">Payments</p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">RESOURCES</h3>
          <p className="mb-3 text-sm text-gray-600">Free eBooks</p>
          <p className="mb-3 text-sm text-gray-600">Development Tutorial</p>
          <p className="mb-3 text-sm text-gray-600">How to - Blog</p>
          <p className="text-sm text-gray-600">YouTube Playlist</p>
        </div>

      </div>

      <div className="container-page flex flex-col items-center justify-between gap-4 border-t border-gray-300 py-6 text-center text-xs text-gray-500 sm:flex-row">
        <p>© 2026 SHOP.CO. All rights reserved.</p>

        <div className="flex flex-wrap justify-center gap-3 font-bold text-gray-700">
          <span>VISA</span>
          <span>Mastercard</span>
          <span>PayPal</span>
          <span>G Pay</span>
        </div>
      </div>
    </footer>
  )
}