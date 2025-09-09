const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

// ✅ Register for an event
router.post('/:eventId', auth, async (req, res) => {
  const eventId = req.params.eventId;
  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.status !== 'approved') {
      return res.status(400).json({ message: 'Event not open for registrations' });
    }

    // Atomically check & increment booked
    const updated = await Event.findOneAndUpdate(
      { _id: eventId, booked: { $lt: event.capacity } },
      { $inc: { booked: 1 } },
      { new: true }
    );

    if (!updated) {
      return res.status(400).json({ message: 'Event is full' });
    }

    try {
      const reg = new Registration({ user: req.user._id, event: eventId });
      await reg.save();
      return res.status(201).json({ message: 'Registered', registration: reg });
    } catch (err) {
      // rollback booked count
      await Event.findByIdAndUpdate(eventId, { $inc: { booked: -1 } });
      if (err.code === 11000) {
        return res.status(400).json({ message: 'Already registered' });
      }
      console.error(err);
      return res.status(500).json({ message: 'Server error creating registration' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Cancel registration (user or admin)
router.delete('/:eventId', auth, async (req, res) => {
  const eventId = req.params.eventId;
  try {
    let query = { user: req.user._id, event: eventId };

    // Admin can cancel any user's registration by passing ?userId=
    if (req.user.role === 'admin' && req.query.userId) {
      query = { user: req.query.userId, event: eventId };
    }

    const reg = await Registration.findOne(query);
    if (!reg) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    await reg.deleteOne();
    await Event.findOneAndUpdate(
      { _id: eventId, booked: { $gt: 0 } },
      { $inc: { booked: -1 } }
    );

    res.json({ message: 'Registration cancelled' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Get my registrations (user only)
router.get('/my', auth, async (req, res) => {
  try {
    const regs = await Registration.find({ user: req.user._id })
      .populate('event');
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Admin: get all registrations for a specific event
router.get('/event/:eventId', auth, admin, async (req, res) => {
  try {
    const regs = await Registration.find({ event: req.params.eventId })
      .populate('user', 'name email')
      .populate('event', 'title date');
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching registrations' });
  }
});

// ✅ Admin: get all registrations (across all events)
router.get('/all', auth, admin, async (req, res) => {
  try {
    const regs = await Registration.find()
      .populate('user', 'name email')
      .populate('event', 'title date');
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching all registrations' });
  }
});

module.exports = router;
