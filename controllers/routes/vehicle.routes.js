const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');
const vehicleLimiter = require('../middlewares/rateLimiter');

// POST /vehicles/add/
// rateLimiter sirf is route par apply hoga
router.post('/add', vehicleLimiter, vehicleController.addVehicle);

module.exports = router;
