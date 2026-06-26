import { createContext, useContext, useState } from "react";
import api from "../utils/api";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  const createBooking = async (bookingData) => {
    setLoading(true);
    try {
      const { data } = await api.post("/bookings", bookingData);
      setCurrentBooking(data);
      setBookings((prev) => [data, ...prev]);
      return { success: true, booking: data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Booking failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/bookings");
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status: "cancelled" });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b))
      );
      return { success: true };
    } catch (error) {
      return { success: false, message: "Failed to cancel booking" };
    }
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        currentBooking,
        loading,
        createBooking,
        fetchBookings,
        cancelBooking,
        setCurrentBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
};
