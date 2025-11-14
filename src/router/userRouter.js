const express = require('express')
const router = express.Router()
const userController = require('../controller/userControler')

router.post('/post',userController.createUser)

module.exports = router