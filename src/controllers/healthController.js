const getHome = (req, res) => {
  res.send('Bienvenue sur MediShop backend !');
};

const getHealth = (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
};

module.exports = {
  getHome,
  getHealth,
};
