const Trip = require('../models/travlr');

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

module.exports = {
  tripsList,
  tripsFindByCode
};
