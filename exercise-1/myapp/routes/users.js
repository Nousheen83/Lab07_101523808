var express = require('express');
var router = express.Router();
var bodyParser = require('body-parser');

// middleware
router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// GET test route
router.get('/', function(req, res) {
  res.send('Users GET route working');
});

// POST route
router.post('/post-test', function(req, res) {
  console.log("POST DATA:", req.body);
  res.send('POST received!');
});

module.exports = router;