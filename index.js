const express = require('express');

const employees = require('./employees');
const passengers = require('../../routes/passengers');
const payments = require('../../routes/payments');
const routes = require('../../routes/routes');
const vehicles = require('../../routes/vehicles');
const auth = require('./auth');

const router = express.Router();

router.use('/employees', employees);
router.use('/passengers', passengers);
router.use('/payments', payments);
router.use('/routes', routes);
router.use('/vehicles', vehicles);
router.use('/auth', auth);

module.exports = router;