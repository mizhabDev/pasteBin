const express = require('express');
const controller  = require('../controller/controller');
const router = express.Router();

router.get('/',controller.getFrontPage);
router.post('/',controller.submitForm);
router.get('/paste/:link',controller.getLinkPage)


module.exports= router;
