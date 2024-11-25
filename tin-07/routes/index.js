var express = require('express');
var router = express.Router();

const mainController = require('../controllers/mainController');


/* GET home page. */
router.get('/',mainController.showPlainForm);
router.post('/', mainController.showForm);

module.exports = router;
