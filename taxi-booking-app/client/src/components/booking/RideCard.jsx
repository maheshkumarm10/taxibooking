import { FaMapMarkerAlt, FaFlagCheckered, FaClock } from "react-icons/fa";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  "in-progress": "bg-green-100 text-green-800",
  completed: "bg-gray-100 text-gray-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function RideCard({ booking, onCancel }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
            statusColors[booking.status]
          }`}
        >
          {booking.status}
        </span>
        <span className="text-xs text-gray-500">
          {new Date(booking.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm">
          <FaMapMarkerAlt className="text-green-500 shrink-0" />
          <span className="text-gray-700">{booking.pickup.address}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <FaFlagCheckered className="text-red-500 shrink-0" />
          <span className="text-gray-700">{booking.dropoff.address}</span>
        </div>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="capitalize font-medium">{booking.vehicleType}</span>
          {booking.fare && <span className="font-bold text-gray-900">${booking.fare}</span>}
        </div>
        {(booking.status === "pending" || booking.status === "confirmed") && onCancel && (
          <button
            onClick={() => onCancel(booking._id)}
            className="text-sm text-red-500 hover:text-red-700 font-medium transition"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
