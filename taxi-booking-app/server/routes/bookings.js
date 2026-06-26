const express = require("express");
const { body } = require("express-validator");
const {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
} = require("../controllers/bookingController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  auth,
  [
    body("pickup.address").notEmpty().withMessage("Pickup address is required"),
    body("dropoff.address").notEmpty().withMessage("Dropoff address is required"),
    body("vehicleType")
      .optional()
      .isIn(["economy", "comfort", "premium", "suv"])
      .withMessage("Invalid vehicle type"),
  ],
  createBooking
);

router.get("/", auth, getBookings);
router.get("/:id", auth, getBookingById);
router.patch("/:id/status", auth, updateBookingStatus);

module.exports = router;
