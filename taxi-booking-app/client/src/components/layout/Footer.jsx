import { FaCar } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-yellow-500 mb-3">
              <FaCar />
              <span>TaxiGo</span>
            </div>
            <p className="text-sm">
              Fast, reliable rides at your fingertips. Book a taxi anytime, anywhere.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-yellow-500 transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-yellow-500 transition">Contact</a></li>
              <li><a href="/faq" className="hover:text-yellow-500 transition">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>support@taxigo.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Ride Street, City</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} TaxiGo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
