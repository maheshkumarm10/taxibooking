import { useEffect } from "react";
import { useBooking } from "../context/BookingContext";
import RideCard from "../components/booking/RideCard";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function MyRides() {
  const { bookings, loading, fetchBookings, cancelBooking } = useBooking();

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    const result = await cancelBooking(id);
    if (result.success) {
      toast.success("Ride cancelled");
    } else {
      toast.error(result.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Rides</h1>
          <p className="text-gray-500">Your booking history</p>
        </div>
        <Link
          to="/book"
          className="bg-yellow-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-yellow-600 transition"
        >
          New Ride
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg mb-4">No rides yet</p>
          <Link
            to="/book"
            className="text-yellow-600 font-semibold hover:underline"
          >
            Book your first ride
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <RideCard
              key={booking._id}
              booking={booking}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
