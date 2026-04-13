/* GET travel page */
const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json'
  }
};

const travel = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint, options);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    const json = await response.json();

    if (!Array.isArray(json)) {
      return res.status(500).render('error', {
        message: 'API lookup error: unexpected response',
        error: {}
      });
    }

    if (json.length === 0) {
      return res.status(404).render('error', {
        message: 'No trips found',
        error: {}
      });
    }

    return res.render('travel', { title: 'Travlr Getaways', trips: json });
  } catch (err) {
    return res.status(500).render('error', {
      message: err.message,
      error: {}
    });
  }
};

module.exports = {
  travel
};
