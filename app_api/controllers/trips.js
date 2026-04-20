const Trip = require('../models/travlr');

const tripFields = [
  'code',
  'name',
  'length',
  'start',
  'resort',
  'perPerson',
  'image',
  'description'
];

const buildTripPayload = body => {
  const trip = {};

  tripFields.forEach(field => {
    if (body[field] !== undefined) {
      trip[field] = body[field];
    }
  });

  return trip;
};

const validateTripPayload = trip => {
  const missingFields = tripFields.filter(field => !trip[field]);

  if (missingFields.length > 0) {
    return `Missing required fields: ${missingFields.join(', ')}`;
  }

  const startDate = new Date(trip.start);
  if (Number.isNaN(startDate.getTime())) {
    return 'Field "start" must be a valid date';
  }

  trip.start = startDate;
  return null;
};

const tripsList = (req, res) => {
  Trip.find()
    .exec()
    .then(trips => res.status(200).json(trips))
    .catch(err => res.status(500).json(err));
};

const tripsFindByCode = (req, res) => {
  Trip.findOne({ code: req.params.tripCode })
    .exec()
    .then(trip => {
      if (!trip) {
        return res.status(404).json({ message: 'tripCode not found' });
      }
      res.status(200).json(trip);
    })
    .catch(err => res.status(500).json(err));
};

const tripsAddTrip = (req, res) => {
  const trip = buildTripPayload(req.body);
  const validationError = validateTripPayload(trip);

  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  return Trip.create(trip)
    .then(createdTrip => res.status(201).json(createdTrip))
    .catch(err => {
      if (err.code === 11000) {
        return res.status(409).json({ message: 'Trip code already exists' });
      }

      return res.status(500).json(err);
    });
};

const tripsUpdateTrip = (req, res) => {
  const trip = buildTripPayload(req.body);
  const validationError = validateTripPayload(trip);

  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  return Trip.findOneAndUpdate(
    { code: req.params.tripCode },
    trip,
    { new: true, runValidators: true }
  )
    .exec()
    .then(updatedTrip => {
      if (!updatedTrip) {
        return res.status(404).json({ message: 'tripCode not found' });
      }

      return res.status(200).json(updatedTrip);
    })
    .catch(err => res.status(500).json(err));
};

const tripsDeleteTrip = (req, res) => {
  return Trip.findOneAndDelete({ code: req.params.tripCode })
    .exec()
    .then(deletedTrip => {
      if (!deletedTrip) {
        return res.status(404).json({ message: 'tripCode not found' });
      }

      return res.status(204).send();
    })
    .catch(err => res.status(500).json(err));
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
