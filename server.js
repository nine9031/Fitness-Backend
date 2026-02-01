const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const serviceRoutes = require("./routes/service.routes");
const bookingRoutes = require("./routes/booking.routes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
