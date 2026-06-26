import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { validateBookingForm } from "../utils/validation";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";
import VehicleSelector from "../components/booking/VehicleSelector";
import FareEstimate from "../components/booking/FareEstimate";
import { FaMapMarkerAlt, FaFlagCheckered } from "react-icons/fa";
import toast from "react-hot-toast";

export default function BookRide() {
  const { createBooking, loading } = useBooking();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: "",
    vehicleType: "economy",
    scheduledAt: "",
  });
  const [errors, setErrors] = useState({});
  const estimatedDistance = formData.pickup && formData.dropoff ? Math.floor(Math.random() * 20) + 3 : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bookingData = {
      pickup: { address: formData.pickup },
      dropoff: { address: formData.dropoff },
      vehicleType: formData.vehicleType,
      distance: estimatedDistance,
      ...(formData.scheduledAt && { scheduledAt: formData.scheduledAt }),
    };

    const result = await createBooking(bookingData);
    if (result.success) {
      toast.success("Ride booked successfully!");
      navigate("/my-rides");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Book a Ride</h1>
      <p className="text-gray-500 mb-8">
        Enter your locations and pick your vehicle
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-lg text-gray-900 mb-4">
            Locations
          </h2>
          <InputField
            label="Pickup Location"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
            placeholder="Enter pickup address"
            error={errors.pickup}
            icon={FaMapMarkerAlt}
          />
          <InputField
            label="Drop-off Location"
            name="dropoff"
            value={formData.dropoff}
            onChange={handleChange}
            placeholder="Enter drop-off address"
            error={errors.dropoff}
            icon={FaFlagCheckered}
          />
          <div className="mb-0">
            <label
              htmlFor="scheduledAt"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Schedule (optional)
            </label>
            <input
              type="datetime-local"
              id="scheduledAt"
              name="scheduledAt"
              value={formData.scheduledAt}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-lg text-gray-900 mb-4">
            Select Vehicle
          </h2>
          <VehicleSelector
            selected={formData.vehicleType}
            onSelect={(type) =>
              setFormData((prev) => ({ ...prev, vehicleType: type }))
            }
          />
          <FareEstimate
            vehicleType={formData.vehicleType}
            distance={estimatedDistance}
          />
        </div>

        <Button type="submit" loading={loading} className="w-full text-lg">
          Confirm Booking
        </Button>
      </form>
    </div>
  );
}
