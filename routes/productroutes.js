const express = require('express')
const auth= require('../middlewares/authentication')
const accessroles = require('../middlewares/authorization')
const router = express.Router()
const {bulkproducts,createproduct,getproducts,fetchproduct,deleteproduct,updateproduct} = require('../controllers/productcontrollers')


router.post('/bulkproducts',auth,accessroles('admin','seller'),bulkproducts)
router.post('/products',auth,accessroles('admin','seller'),createproduct)
router.get('/productg',auth,getproducts)
router.get('/productf',auth,fetchproduct)
router.delete('/productd/:id',auth,accessroles('admin','seller'),deleteproduct)
router.patch('/productu/:id',auth,accessroles('admin','seller'),updateproduct)

module.exports = router 