const express = require('express');
const cors = require('cors');
const errorHandler = require('./shared/middleware/error.middleware');

// Routes
const authRoutes = require('./modules/auth/auth.routes');
const deviceRoutes = require('./modules/device/device.routes');
const alertRoutes = require('./modules/navigationAlert/navigationAlert.routes');
const settingsRoutes = require('./modules/settings/settings.routes');

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/navigation-alerts', alertRoutes);
app.use('/api/settings', settingsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'WatchNav Pulse Backend Running' });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
