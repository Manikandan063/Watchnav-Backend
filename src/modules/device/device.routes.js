const express = require('express');
const Device = require('./device.model');
const authenticate = require('../../shared/middleware/auth.middleware');

const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  try {
    const device = await Device.create({ ...req.body, userId: req.user.id });
    res.status(201).json(device);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', authenticate, async (req, res) => {
  try {
    const devices = await Device.find({ userId: req.user.id });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
