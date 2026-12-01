const express = require('express');
const router = express.Router();

const {
    createBooking,
    getAllBookings,
    getBookingById,
    updateBooking,
    cancelBooking
} = require('../controllers/bookingController');

// Test Route
router.get('/', (req, res) => {
    res.send('Booking Management API is Working');
});

// Get All Bookings
router.get('/all', getAllBookings);

// Create Booking
router.post('/create', createBooking);

// Cancel Booking
router.delete('/:id/cancel', cancelBooking);

// Update Booking
router.put('/:id', updateBooking);

// Get Booking By ID
router.get('/:id', getBookingById);

module.exports = router;