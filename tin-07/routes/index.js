var express = require('express');
var router = express.Router();

const mainController = require('../controllers/mainController');


/* GET home page. */
router.get('/',mainController.showPlainForm);
router.post('/', mainController.showForm);
router.get('/periodical',mainController.showPeriodical);
router.post('/periodical',mainController.showFormPeriodical);
router.post('/periodicalReload',mainController.showFormReload);
module.exports = router;
