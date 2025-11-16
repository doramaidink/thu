const express = require('express')

const router = express.Router();
const loginController = require('../controllers/loginController')


router.get('/login/dangky',loginController.dangky);
router.get('/login',loginController.dangnhap);


module.exports = router;