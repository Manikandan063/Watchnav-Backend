const express = require('express');
const NavigationAlert = require('./navigationAlert.model');
const authenticate = require('../../shared/middleware/auth.middleware');

const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  try {
    const alert = await NavigationAlert.create({ ...req.body, userId: req.user.id });
    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', authenticate, async (req, res) => {
  try {
    const alerts = await NavigationAlert.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
