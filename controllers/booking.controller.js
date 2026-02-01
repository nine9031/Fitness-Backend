const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookings = async (req, res) => {
  const bookings = await Booking.find().populate("service");
  res.json(bookings);
};

exports.getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("service");
  res.json(booking);
};
