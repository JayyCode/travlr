const fs = require('fs');
const path = require('path');
const mongoose = require('./db');
const Trip = require('./travlr');

const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

const seed = async () => {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
    console.log(`Seeded ${trips.length} trips.`);
  } catch (err) {
    console.error('Seed failed:', err);
  } finally {
    try {
      await mongoose.connection.close();
    } catch (err) {
      // Ignore close errors to avoid hanging the seed script.
    }
    process.exit(0);
  }
};

seed();
