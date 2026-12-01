const Booking = require('../models/Booking');

// Create New Booking
const createBooking = async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        const savedBooking = await newBooking.save();

        res.status(201).json({
            message: 'Booking created successfully',
            booking: savedBooking
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error creating booking',
            error: error.message
        });
    }
};

// Get All Bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.status(200).json({
            message: 'All bookings fetched successfully',
            bookings
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching bookings',
            error: error.message
        });
    }
};

// Get Booking By ID
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking fetched successfully',
            booking
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error fetching booking',
            error: error.message
        });
    }
};

// Update Booking
const updateBooking = async (req, res) => {
    try {
        const updatedBooking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBooking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking updated successfully',
            booking: updatedBooking
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error updating booking',
            error: error.message
        });
    }
};

// Cancel Booking
const cancelBooking = async (req, res) => {
    try {
        const cancelledBooking = await Booking.findByIdAndUpdate(
            req.params.id,
            { bookingStatus: 'Cancelled' },
            { new: true, runValidators: true }
        );

        if (!cancelledBooking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            message: 'Booking cancelled successfully',
            booking: cancelledBooking
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error cancelling booking',
            error: error.message
        });
    }
};

// Export All Functions
module.exports = {
    createBooking,
    getAllBookings,
    getBookingById,
    updateBooking,
    cancelBooking
};