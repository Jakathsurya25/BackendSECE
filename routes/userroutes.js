
const {signup,signin} = require('../controllers/usercontrollers')
const uservalidate = require('../middlewares/uservalidate')
const express = require('express')
let router = express.Router()

router.post('/register',signup)
router.post('/login',signin)

module.exports = router