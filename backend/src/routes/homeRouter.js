const express = require('express')

const router = express.Router();
const homeController = require('../controllers/homeController')


router.get('/bar',homeController.bar);
router.get('/homestay',homeController.homestay);
router.get('/restaurant',homeController.restaurant);
router.get('/',homeController.home);

module.exports = router;