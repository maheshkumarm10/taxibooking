import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaCar, FaShieldAlt, FaClock, FaMapMarkedAlt } from "react-icons/fa";

const features = [
  {
    icon: FaCar,
    title: "Wide Vehicle Range",
    desc: "Choose from Economy to Premium vehicles based on your comfort.",
  },
  {
    icon: FaShieldAlt,
    title: "Safe & Secure",
    desc: "Verified drivers, real-time tracking, and 24/7 support.",
  },
  {
    icon: FaClock,
    title: "Quick Pickup",
    desc: "Get a ride in minutes with our efficient matching system.",
  },
  {
    icon: FaMapMarkedAlt,
    title: "Live Tracking",
    desc: "Track your ride in real-time from pickup to drop-off.",
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Your Ride, <br className="hidden sm:block" />
            Just a Tap Away
          </h1>
          <p className="text-lg sm:text-xl mb-8 text-yellow-100 max-w-2xl mx-auto">
            Book a taxi in seconds. Reliable drivers, transparent pricing, and
            real-time tracking — all in one app.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={user ? "/book" : "/register"}
              className="bg-white text-yellow-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-50 transition shadow-lg"
            >
              {user ? "Book a Ride" : "Get Started"}
            </Link>
            {!user && (
              <Link
                to="/login"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose TaxiGo?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition text-center border border-gray-100"
            >
              <div className="bg-yellow-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon className="text-2xl text-yellow-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Enter Location", desc: "Set your pickup and drop-off points" },
              { step: "2", title: "Choose Vehicle", desc: "Pick from Economy, Comfort, Premium, or SUV" },
              { step: "3", title: "Enjoy Your Ride", desc: "Get matched with a driver and track in real-time" },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Ready to Ride?
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Join thousands of riders who trust TaxiGo for their daily commute.
        </p>
        <Link
          to={user ? "/book" : "/register"}
          className="inline-block bg-yellow-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-600 transition shadow-lg"
        >
          {user ? "Book Now" : "Sign Up Free"}
        </Link>
      </section>
    </div>
  );
}
