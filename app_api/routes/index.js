var express = require('express');
var router = express.Router();
var ctrlTrips = require('../controllers/trips');
var ctrlAuth = require('../controllers/authentication');
var auth = require('../middleware/auth');

router.get('/trips', ctrlTrips.tripsList);
router.get('/trips/:tripCode', ctrlTrips.tripsFindByCode);
router.post('/trips', auth, ctrlTrips.tripsAddTrip);
router.put('/trips/:tripCode', auth, ctrlTrips.tripsUpdateTrip);
router.delete('/trips/:tripCode', auth, ctrlTrips.tripsDeleteTrip);

router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

module.exports = router;
