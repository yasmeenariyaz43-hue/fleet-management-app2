require('dotenv').config();

const express = require('express');
const logger = require('./middlewares/logger');

const app = express();
app.use(express.json());

// 6️⃣ Global Logger Middleware
app.use(logger);

// Import Routes (To be created in /routes folder)
const userRoutes = require('./routes/user.routes');
const vehicleRoutes = require('./routes/vehicle.routes');
const tripRoutes = require('./routes/trip.routes');
const analyticsRoutes = require('./routes/analytics.routes');
 
// Route Middlewares
app.use('/users', userRoutes);
app.use('/vehicles', vehicleRoutes);
app.use('/trips', tripRoutes);
app.use('/analytics', analyticsRoutes);

// 6️⃣ Undefined Route Middleware (404)
app.use((req, res) => {
    res.status(404).json({ message: "This Request Is Not Found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Fleet Management API running on port ${PORT}`);
});
