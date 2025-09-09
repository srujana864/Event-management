const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Event = require('../models/Event');

// Create event (any authenticated user)
router.post('/', auth, async (req, res) => {
  try {
    const event = new Event({
      ...req.body,
      createdBy: req.user._id,
      status: 'pending', // default until admin approves
      booked: 0
    });
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating event' });
  }
});

// Get all approved events (with optional filter by date/location)
router.get('/', async (req, res) => {
  try {
    const { date, location } = req.query;
    const filter = { status: 'approved' };
    if (date) filter.date = date;
    if (location) filter.location = location;

    const events = await Event.find(filter);
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching events' });
  }
});

// Update event (creator or admin)
router.put('/:id', auth, async (req, res) => {
  try {
    // Prevent normal users from changing restricted fields
    const updateData = { ...req.body };
    delete updateData.createdBy;
    delete updateData.status;
    delete updateData.booked;

    let query = { _id: req.params.id, createdBy: req.user._id };

    // If admin, override restriction
    if (req.user.role === 'admin') {
      query = { _id: req.params.id };
    }

    const event = await Event.findOneAndUpdate(query, updateData, { new: true });

    if (!event) {
      return res.status(404).json({ message: 'Event not found or you are not allowed to update' });
    }

    res.json({ message: 'Event updated', event });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating event' });
  }
});

// Delete event (creator or admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    let query = { _id: req.params.id, createdBy: req.user._id };

    // If admin, override restriction
    if (req.user.role === 'admin') {
      query = { _id: req.params.id };
    }

    const event = await Event.findOneAndDelete(query);
    if (!event) {
      return res.status(404).json({ message: 'Event not found or you are not allowed to delete' });
    }

    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting event' });
  }
});

// Approve/reject event (admin only)
router.put('/:id/approve', auth, admin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const event = await Event.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });

    res.json({ message: `Event ${status}`, event });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error approving event' });
  }
});

module.exports = router;
