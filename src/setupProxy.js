const { handler } = require('../netlify/functions/r2-gallery');

module.exports = function (app) {
  app.get('/.netlify/functions/r2-gallery', async (req, res) => {
    const result = await handler();
    res.status(result.statusCode).set(result.headers).send(result.body);
  });
};
