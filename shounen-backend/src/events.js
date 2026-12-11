const express = require('express');

function createRouter(db) {
  const router = express.Router();

  router.get('/api/quotes', (req, res, next) => {
    const server = req.query.server;
    const filterByServer =
      typeof server === 'string' && server.length > 0 && server !== 'undefined';

    let query;
    let params = [];
    if (server === 'micoolman') {
      query = 'SELECT * FROM quotes';
    }
    else if (filterByServer) {
      query = 'SELECT * FROM quotes WHERE guildId = ?';
      params = [server];
    }
    else {
      query = 'SELECT * FROM quotes WHERE guildId IS NULL';
    }

    db.query(query, params, (error, result) => {
      if (error) {
        console.error(error);
        res.status(500).json({ status: 'error' });
      } else {
        res.status(200).json(result);
      }
    });
  });

  router.get('/api/images', (req, res, next) => {
    const server = req.query.server;
    const filterByServer =
      typeof server === 'string' && server.length > 0 && server !== 'undefined';

    let query;
    let params = [];
    if (server === 'micoolman') {
      query = 'SELECT * FROM images';
    }
    else if (filterByServer) {
      query = 'SELECT * FROM images WHERE guildId = ?';
      params = [server];
    }
    else {
      query = 'SELECT * FROM images WHERE guildId IS NULL';
    }

    db.query(query, params, (error, result) => {
      if (error) {
        console.error(error);
        res.status(500).json({ status: 'error' });
      } else {
        res.status(200).json(result);
      }
    });
  });

  return router;
}

module.exports = createRouter;